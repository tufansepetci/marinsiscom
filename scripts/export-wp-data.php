<?php
// Read-only WordPress data exporter for Marinsis migration
$cfg = file_get_contents('c:/wamp64/www/marinsis/wp-config.php');
preg_match("/define\(\s*'DB_NAME',\s*'([^']+)'/", $cfg, $m); $db = $m[1];
preg_match("/define\(\s*'DB_USER',\s*'([^']+)'/", $cfg, $m); $user = $m[1];
preg_match("/define\(\s*'DB_PASSWORD',\s*'([^']*)'/", $cfg, $m); $pass = $m[1];
preg_match("/define\(\s*'DB_HOST',\s*'([^']+)'/", $cfg, $m); $host = $m[1];
preg_match('/\$table_prefix\s*=\s*\'([^\']+)\'/', $cfg, $m); $pfx = $m[1];

$pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
  PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);

function get_meta($pdo, $pfx, $pid, $key) {
  $st = $pdo->prepare("SELECT meta_value FROM {$pfx}postmeta WHERE post_id=? AND meta_key=? LIMIT 1");
  $st->execute([$pid, $key]);
  $v = $st->fetchColumn();
  return $v !== false ? $v : '';
}

function get_attached_file($pdo, $pfx, $attId) {
  if (!$attId) return '';
  return get_meta($pdo, $pfx, (int)$attId, '_wp_attached_file');
}

function normalize_upload_path($url) {
  if (!$url) return '';
  if (strpos($url, 'maxbizz.s3.amazonaws.com') !== false) return '';
  if (preg_match('#wp-content/uploads/(.+)$#i', $url, $m)) {
    return urldecode($m[1]);
  }
  return '';
}

function extract_elementor_content($pdo, $pfx, $pid) {
  $data = get_meta($pdo, $pfx, $pid, '_elementor_data');
  $blocks = [];
  $images = [];
  if ($data) {
    $arr = json_decode($data, true);
    if (is_array($arr)) {
      $walk = function($nodes) use (&$walk, &$blocks, &$images) {
        foreach ($nodes as $n) {
          $s = $n['settings'] ?? [];
          if (is_array($s)) {
            $wt = $n['widgetType'] ?? '';
            if (!empty($s['title']) && is_string($s['title'])) {
              $t = trim(strip_tags($s['title']));
              if ($t && stripos($t, 'maxbizz') === false) $blocks[] = ['type' => 'h2', 'text' => $t];
            }
            if (!empty($s['editor']) && is_string($s['editor'])) {
              $html = trim($s['editor']);
              if ($html) $blocks[] = ['type' => 'html', 'html' => $html];
            }
            if (!empty($s['description']) && is_string($s['description'])) {
              $t = trim(strip_tags($s['description']));
              if ($t) $blocks[] = ['type' => 'p', 'text' => $t];
            }
            if (!empty($s['des']) && is_string($s['des'])) {
              $t = trim(strip_tags($s['des']));
              if ($t) $blocks[] = ['type' => 'p', 'text' => $t];
            }
            if (!empty($s['icon_list']) && is_array($s['icon_list'])) {
              $items = [];
              foreach ($s['icon_list'] as $it) {
                if (!empty($it['text'])) $items[] = trim(strip_tags($it['text']));
              }
              if ($items) $blocks[] = ['type' => 'list', 'items' => $items];
            }
            foreach (['image', 'background_image'] as $ik) {
              if (!empty($s[$ik]['url'])) {
                $p = normalize_upload_path($s[$ik]['url']);
                if ($p) $images[] = $p;
              }
            }
            if (!empty($s['gallery']) && is_array($s['gallery'])) {
              foreach ($s['gallery'] as $g) {
                if (!empty($g['url'])) {
                  $p = normalize_upload_path($g['url']);
                  if ($p) $images[] = $p;
                }
              }
            }
          }
          if (!empty($n['elements'])) $walk($n['elements']);
        }
      };
      $walk($arr);
    }
  }
  $htmlParts = [];
  $plainParts = [];
  $seen = [];
  foreach ($blocks as $b) {
    if ($b['type'] === 'h2') {
      $key = 'h2:' . $b['text'];
      if (isset($seen[$key])) continue;
      $seen[$key] = true;
      $htmlParts[] = '<h3>' . htmlspecialchars($b['text'], ENT_QUOTES, 'UTF-8') . '</h3>';
      $plainParts[] = $b['text'];
    } elseif ($b['type'] === 'html') {
      $clean = trim(strip_tags($b['html'], '<p><br><ul><ol><li><strong><b><em><h3><h4><a>'));
      if ($clean && !isset($seen[$clean])) {
        $seen[$clean] = true;
        $htmlParts[] = $clean;
        $plainParts[] = trim(preg_replace('/\s+/', ' ', strip_tags($clean)));
      }
    } elseif ($b['type'] === 'p') {
      if (!isset($seen[$b['text']])) {
        $seen[$b['text']] = true;
        $htmlParts[] = '<p>' . htmlspecialchars($b['text'], ENT_QUOTES, 'UTF-8') . '</p>';
        $plainParts[] = $b['text'];
      }
    } elseif ($b['type'] === 'list') {
      $lis = array_map(fn($x) => '<li>' . htmlspecialchars($x, ENT_QUOTES, 'UTF-8') . '</li>', $b['items']);
      $htmlParts[] = '<ul>' . implode('', $lis) . '</ul>';
      $plainParts[] = implode(' • ', $b['items']);
    }
  }
  return [
    'html' => implode("\n", $htmlParts),
    'plain' => trim(implode(' ', $plainParts)),
    'images' => array_values(array_unique($images)),
  ];
}

// 1. Products (77 real published products)
$products = [];
$prodRows = $pdo->query("SELECT ID, post_title, post_name, post_excerpt, post_content, post_date FROM {$pfx}posts WHERE post_type='product' AND post_status='publish' ORDER BY ID DESC")->fetchAll();
foreach ($prodRows as $r) {
  $pid = (int)$r['ID'];
  $sku = get_meta($pdo, $pfx, $pid, '_sku');
  $thumbId = get_meta($pdo, $pfx, $pid, '_thumbnail_id');
  $coverFile = get_attached_file($pdo, $pfx, $thumbId);
  $galIds = array_filter(explode(',', (string)get_meta($pdo, $pfx, $pid, '_product_image_gallery')));
  $galFiles = [];
  if ($coverFile) $galFiles[] = $coverFile;
  foreach ($galIds as $gid) {
    $gf = get_attached_file($pdo, $pfx, (int)$gid);
    if ($gf && !in_array($gf, $galFiles, true)) $galFiles[] = $gf;
  }
  $catStmt = $pdo->prepare("SELECT t.name, t.slug FROM {$pfx}term_relationships tr JOIN {$pfx}term_taxonomy tt ON tr.term_taxonomy_id=tt.term_taxonomy_id JOIN {$pfx}terms t ON tt.term_id=t.term_id WHERE tr.object_id=? AND tt.taxonomy='product_cat'");
  $catStmt->execute([$pid]);
  $cats = $catStmt->fetchAll();
  $catNames = array_map(fn($c) => html_entity_decode($c['name'], ENT_QUOTES, 'UTF-8'), $cats);

  $brand = 'Marinsis';
  foreach (['Simrad', 'B&G', 'Lowrance'] as $b) {
    if (in_array($b, $catNames, true) || stripos($r['post_title'], $b) !== false) {
      $brand = $b;
      break;
    }
  }
  $nonBrandCats = array_values(array_filter($catNames, fn($c) => !in_array($c, ['Simrad', 'B&G', 'Lowrance', 'Seyir Sistemleri'], true)));
  $primaryCat = $nonBrandCats[0] ?? ($catNames[0] ?? 'Seyir Sistemleri');

  $shortDesc = trim(preg_replace('/\s+/', ' ', strip_tags(html_entity_decode((string)$r['post_excerpt'], ENT_QUOTES, 'UTF-8'))));
  $descHtml = trim((string)$r['post_content']);
  if (!$descHtml && $r['post_excerpt']) {
    $descHtml = '<p>' . nl2br(htmlspecialchars($shortDesc, ENT_QUOTES, 'UTF-8')) . '</p>';
  }

  $slug = urldecode($r['post_name']);
  $slug = preg_replace('/[^a-z0-9\-]+/i', '-', strtolower($slug));
  $slug = trim(preg_replace('/-+/', '-', $slug), '-');
  if (!$slug) $slug = 'urun-' . $pid;

  $products[] = [
    'wpId' => $pid,
    'title' => html_entity_decode($r['post_title'], ENT_QUOTES, 'UTF-8'),
    'slug' => $slug,
    'sku' => $sku,
    'brand' => $brand,
    'primaryCategory' => $primaryCat,
    'categories' => array_values(array_unique($catNames)),
    'shortDescription' => mb_substr($shortDesc, 0, 320),
    'descriptionHtml' => $descHtml,
    'coverFile' => $coverFile,
    'galleryFiles' => $galFiles,
    'createdAt' => $r['post_date'],
  ];
}

// 2. Real Service Pages (16 pages in 4 pillars)
$serviceDefs = [
  ['id' => 2288, 'pillar' => 'Seyir, Balıkçılık ve Haberleşme Sistemleri', 'parentSlug' => '', 'icon' => 'Compass', 'fallbackImg' => '2021/11/bandgzeus3s-scaled.webp'],
  ['id' => 977,  'pillar' => 'Seyir, Balıkçılık ve Haberleşme Sistemleri', 'parentSlug' => 'seyir-balikcilik-ve-haberlesme-sistemleri', 'icon' => 'Navigation', 'fallbackImg' => '2021/11/simradnssevo3s.webp'],
  ['id' => 2293, 'pillar' => 'Seyir, Balıkçılık ve Haberleşme Sistemleri', 'parentSlug' => 'seyir-balikcilik-ve-haberlesme-sistemleri', 'icon' => 'Fish', 'fallbackImg' => '2021/12/balik-bulucu-marinsis-scaled.jpg'],
  ['id' => 2296, 'pillar' => 'Seyir, Balıkçılık ve Haberleşme Sistemleri', 'parentSlug' => 'seyir-balikcilik-ve-haberlesme-sistemleri', 'icon' => 'Radio', 'fallbackImg' => '2021/11/simradr3016radardisplay.png'],

  ['id' => 2298, 'pillar' => 'Elektronik ve Otomasyon Sistemleri', 'parentSlug' => '', 'icon' => 'Cpu', 'fallbackImg' => '2021/12/control4-marinsis-bodrum-1.jpeg'],
  ['id' => 2300, 'pillar' => 'Elektronik ve Otomasyon Sistemleri', 'parentSlug' => 'elektronik-ve-otomasyon-sistemleri', 'icon' => 'Zap', 'fallbackImg' => '2021/12/marinsis-elektronik-sistemler.jpeg'],
  ['id' => 2302, 'pillar' => 'Elektronik ve Otomasyon Sistemleri', 'parentSlug' => 'elektronik-ve-otomasyon-sistemleri', 'icon' => 'Sliders', 'fallbackImg' => '2021/12/control4-marinsis-bodrum.jpeg'],

  ['id' => 2306, 'pillar' => 'Multimedia, Ses, Data Sistemleri', 'parentSlug' => '', 'icon' => 'Volume2', 'fallbackImg' => '2021/12/ses-sistemi-top-marinsis-bodrum.jpg'],
  ['id' => 2304, 'pillar' => 'Multimedia, Ses, Data Sistemleri', 'parentSlug' => 'multimedia-ses-data-sistemleri', 'icon' => 'Tv', 'fallbackImg' => '2021/12/ayna-tv-yat-tekne-bodrum-servis.jpeg'],
  ['id' => 2308, 'pillar' => 'Multimedia, Ses, Data Sistemleri', 'parentSlug' => 'multimedia-ses-data-sistemleri', 'icon' => 'Music', 'fallbackImg' => '2021/12/ses-sistemleri-tekne-yat-bodrum.png'],
  ['id' => 2310, 'pillar' => 'Multimedia, Ses, Data Sistemleri', 'parentSlug' => 'multimedia-ses-data-sistemleri', 'icon' => 'Wifi', 'fallbackImg' => '2021/12/yat-tekne-tv-sistemleri.jpeg'],

  ['id' => 2312, 'pillar' => 'Güvenlik Sistemleri', 'parentSlug' => '', 'icon' => 'ShieldCheck', 'fallbackImg' => '2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg'],
  ['id' => 2314, 'pillar' => 'Güvenlik Sistemleri', 'parentSlug' => 'yangin-kamera-ve-alarm-sistemleri', 'icon' => 'Flame', 'fallbackImg' => '2021/10/bodrum-yolcu-gemisi-cruise-ship-scaled.jpg'],
  ['id' => 2316, 'pillar' => 'Güvenlik Sistemleri', 'parentSlug' => 'yangin-kamera-ve-alarm-sistemleri', 'icon' => 'BellRing', 'fallbackImg' => '2021/10/surat-teknesi-bodrum-marinsis.jpg'],
  ['id' => 2319, 'pillar' => 'Güvenlik Sistemleri', 'parentSlug' => 'yangin-kamera-ve-alarm-sistemleri', 'icon' => 'Camera', 'fallbackImg' => '2021/10/flir.png'],
];

$services = [];
foreach ($serviceDefs as $idx => $sd) {
  $st = $pdo->prepare("SELECT ID, post_title, post_name, post_date FROM {$pfx}posts WHERE ID=?");
  $st->execute([$sd['id']]);
  $row = $st->fetch();
  if (!$row) continue;
  $ext = extract_elementor_content($pdo, $pfx, $sd['id']);
  $cover = $ext['images'][0] ?? $sd['fallbackImg'];
  $services[] = [
    'wpId' => $sd['id'],
    'title' => html_entity_decode($row['post_title'], ENT_QUOTES, 'UTF-8'),
    'slug' => $row['post_name'],
    'parentSlug' => $sd['parentSlug'],
    'pillarTitle' => $sd['pillar'],
    'iconName' => $sd['icon'],
    'shortDescription' => mb_substr($ext['plain'], 0, 260),
    'contentHtml' => $ext['html'],
    'coverFile' => $cover,
    'sortOrder' => $idx + 1,
    'createdAt' => $row['post_date'],
  ];
}

// 3. Portfolio Project (Dağlarca Gulet)
$projExt = extract_elementor_content($pdo, $pfx, 773);
$project = [
  'wpId' => 773,
  'title' => 'Dağlarca Gulet Teknesi - Bodrum',
  'slug' => 'daglarca-gulet-teknesi-bodrum',
  'clientName' => 'Çağdaş İnşaat',
  'vesselType' => 'Gulet',
  'vesselName' => 'Dağlarca',
  'projectDate' => '28 Nisan 2017',
  'location' => 'Bodrum / Muğla',
  'summary' => 'Lüks mavi yolculuk guleti Dağlarca için gizlenmiş TV, üst düzey ses/multimedya, otomasyon, kamera, data ve yangın güvenlik sistemlerinin anahtar teslim kurulumu.',
  'contentHtml' => $projExt['html'],
  'coverFile' => '2020/09/daglarca-marinsis-bodrum.jpg',
  'galleryFiles' => [
    '2020/09/daglarca-marinsis-bodrum.jpg',
    '2020/09/daglarca-marinsis-bodrum2.jpg',
    '2020/09/daglarca-marinsis-bodrum3.jpg',
    '2020/09/daglarca-marinsis-bodrum4.jpg',
  ],
  'systems' => ['Elektronik Sistemleri', 'Otomasyon Sistemleri', 'Multimedia Sistemleri', 'Ses Sistemleri', 'Data Sistemleri', 'Kamera Sistemleri', 'Yangın Sistemleri'],
];

// 4. Partner Brands
$partnerDefs = [
  ['name' => 'Simrad', 'slug' => 'simrad', 'file' => '2021/10/simrad-bodrum-marinsis.png', 'category' => 'Seyir & Radar'],
  ['name' => 'B&G', 'slug' => 'bandg', 'file' => '2021/10/bandg-bodrum-marinsis.png', 'category' => 'Yelken Elektroniği'],
  ['name' => 'Lowrance', 'slug' => 'lowrance', 'file' => '2021/10/lowrance-bodrum-marinsis.png', 'category' => 'Balıkçılık & Sonar'],
  ['name' => 'Intellian', 'slug' => 'intellian', 'file' => '2021/10/intelian-bodrum-marinsis.png', 'category' => 'Uydu & Haberleşme'],
  ['name' => 'JL Audio', 'slug' => 'jl-audio', 'file' => '2021/10/jlaudio-bodrum-marinsis.png', 'category' => 'Marine Ses'],
  ['name' => 'Rockford Fosgate', 'slug' => 'rockford-fosgate', 'file' => '2021/10/pngfind.com-rockford-fosgate-logo-png-5729895.png', 'category' => 'Marine Ses'],
  ['name' => 'Control4', 'slug' => 'control4', 'file' => '2021/10/control4-vector-logo.png', 'category' => 'Yat Otomasyonu'],
  ['name' => 'Crestron', 'slug' => 'crestron', 'file' => '2021/10/crestron-bodrum-marinsis.png', 'category' => 'Yat Otomasyonu'],
  ['name' => 'FLIR', 'slug' => 'flir', 'file' => '2021/10/flir-bodrum-marinsis.png', 'category' => 'Termal Kamera'],
  ['name' => 'Naviop', 'slug' => 'naviop', 'file' => '2021/10/naviop-bodrum-marinsis.png', 'category' => 'Gemi İzleme'],
  ['name' => 'Kongsberg', 'slug' => 'kongsberg', 'file' => '2021/10/kongsberg-bodrum-marinsis.png', 'category' => 'Denizcilik Teknolojisi'],
  ['name' => 'Raytheon', 'slug' => 'raytheon', 'file' => '2021/10/raytheon-bodrum-marinsis.png', 'category' => 'Ticari Navigasyon'],
  ['name' => 'Airmar', 'slug' => 'airmar', 'file' => '2021/10/airmar-bodrum-marinsis.png', 'category' => 'Transducer & Sensör'],
  ['name' => 'C-MAP', 'slug' => 'c-map', 'file' => '2021/10/cmap-bodrum-marinsis.png', 'category' => 'Dijital Harita'],
  ['name' => 'Actisense', 'slug' => 'actisense', 'file' => '2021/10/actidense-bodrum-marinsis.png', 'category' => 'NMEA 2000 Ağı'],
  ['name' => 'Focal', 'slug' => 'focal', 'file' => '2021/10/focal-bodrum-marinsis.png', 'category' => 'Akustik & Ses'],
  ['name' => 'Hatteland', 'slug' => 'hatteland', 'file' => '2021/10/hatteland-bodrum-marinsis.png', 'category' => 'Köprüüstü Ekran'],
  ['name' => 'Ajax', 'slug' => 'ajax', 'file' => '2021/10/ajax-bodrum-marinsis.png', 'category' => 'Güvenlik & Alarm'],
  ['name' => 'Dahua', 'slug' => 'dahua', 'file' => '2021/10/dahua-bodrum-marinsis.png', 'category' => 'Kamera Sistemleri'],
  ['name' => 'Hikvision', 'slug' => 'hikvision', 'file' => '2021/10/hikvision-bodrum-marinsis.png', 'category' => 'Kamera Sistemleri'],
  ['name' => 'Ubiquiti', 'slug' => 'ubiquiti', 'file' => '2021/10/ubnt-ubiquiti-bodrum-marinsis.png', 'category' => 'Marine Data & Wi-Fi'],
];

$export = [
  'exportedAt' => date('c'),
  'products' => $products,
  'services' => $services,
  'projects' => [$project],
  'partnerBrands' => $partnerDefs,
  'extraAssets' => [
    '2020/07/marinsis-logo-1.png',
    '2020/07/marinsis-logo-beyaz-1.png',
    '2020/07/marinsis_bodrum_footer_logo.svg',
    '2021/11/hakkimizda_banner.webp',
    '2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg',
    '2021/11/bandgzeus3s-scaled.webp',
    '2021/12/balik-bulucu-marinsis-scaled.jpg',
    '2021/10/marinsis-bodrum-cup-01.png',
    '2021/12/control4-marinsis-bodrum-1.jpeg',
    '2021/12/ayna-tv-yat-tekne-bodrum-servis.jpeg',
    '2021/12/yat-tekne-tv-sistemleri.jpeg',
    '2021/12/ses-sistemi-top-marinsis-bodrum.jpg',
    '2021/11/simradnssevo3s.webp',
    '2021/11/simradautopilot.png',
    '2021/10/yelkenli-marinsis-bodrum.jpeg',
    '2021/10/bodrum-gulet-marinsis.jpg',
    '2021/10/surat-teknesi-bodrum-marinsis.jpg',
    '2021/10/bodrum-yolcu-gemisi-cruise-ship-scaled.jpg',
    '2021/10/sandal-marinsis-bodrum-scaled.jpg',
  ],
];

file_put_contents('c:/wamp64/www/marinsis-next/scripts/wp-export.json', json_encode($export, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
echo "Exported " . count($products) . " products, " . count($services) . " services, " . count($partnerDefs) . " brands.\n";
