#!/usr/bin/env python3
"""アプリで使う文字だけを抜き出したフォント(fonts/*.woff2)を作る。
  python3 tools/build-fonts.py --check   作り直しが必要なら 1 で終わる（新しい漢字が増えたとき）
  python3 tools/build-fonts.py           作り直す（要: pip install fonttools brotli）
自動取得で新しい漢字の商品が増えると GitHub Actions がこれを実行する。元のフォントは SIL OFL 1.1（fonts/OFL-*.txt）。"""
import os, subprocess, sys, tempfile, urllib.request
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
FONTS = os.path.join(ROOT, 'fonts')
CHARS = os.path.join(FONTS, 'chars.txt')
BASE = 'https://raw.githubusercontent.com/google/fonts/main/ofl/'
RANGES = [(0x20, 0x7E), (0x3000, 0x3015), (0x3041, 0x3096), (0x30A1, 0x30FC), (0xFF01, 0xFF5E)]
# 今後の自動取得で出やすい、食べ物・季節・日付の漢字
EXTRA = '春夏秋冬桜梅桃柚柑橘檸檬林檎葡萄栗柿芋南瓜筍茸椎蓮根葱玉人参胡麻味噌醤油塩酢胡椒山葵生姜唐辛子大蒜豆腐納鮭鯛鯖鰤鮪鰻鮑蛤浅利帆立雲丹蟹海老烏賊蛸牡蠣牛豚鶏鴨羊肉卵乳濃厚旨辛香炙焼煮蒸揚炒漬盛丼重膳定食麺蕎饂飩粥餃饅頭団子餅粉砂糖蜂蜜抹茶焙紅茶珈琲新発売期間数量限定予約販売開始終了登場復活季節月日週末年始祝節分雛祭花見母父敬老七夕土用丑十五夜収穫感謝聖夜初旬上中下旬円税込店舗全国宮崎九州鹿児島熊本福岡長崎佐賀分沖縄北海道産直送特製自家製本格贅沢極上厳選名物人気定番期待贈'
HEAD = 'Lucky Food Navigator0123456789/():.％%点位今すぐ食べるべき店を占う日月火水木金土曜ー〜 +-'
FILES = [('mplusrounded1c/MPLUSRounded1c-Regular.ttf', 'rounded-400.woff2', None), ('mplusrounded1c/MPLUSRounded1c-ExtraBold.ttf', 'rounded-800.woff2', None),
         ('zenmarugothic/ZenMaruGothic-Black.ttf', 'zenmaru-900.woff2', HEAD)]

def needed():
    text = EXTRA + ''.join(chr(c) for a, b in RANGES for c in range(a, b + 1))
    for f in ('index.html', 'move.js', 'menus.js', 'menus-auto.js'):
        text += open(os.path.join(ROOT, f), encoding='utf8').read()
    return {c for c in text if 0x20 <= ord(c) < 0x1F000}

have = set(open(CHARS, encoding='utf8').read()) if os.path.exists(CHARS) else set()
want = needed()
if '--check' in sys.argv:
    miss = sorted(want - have)
    print('不足している文字:', ''.join(miss) if miss else 'なし')
    sys.exit(1 if miss else 0)
chars = ''.join(sorted(want | have))
with tempfile.TemporaryDirectory() as d:
    for src, out, text in FILES:
        ttf, lst = os.path.join(d, 'a.ttf'), os.path.join(d, 'a.txt')
        urllib.request.urlretrieve(BASE + src, ttf)
        open(lst, 'w', encoding='utf8').write(text or chars)
        subprocess.run([sys.executable, '-m', 'fontTools.subset', ttf, '--text-file=' + lst, '--flavor=woff2', '--output-file=' + os.path.join(FONTS, out),
                        '--layout-features=kern,palt,tnum,liga,locl,ccmp', '--no-hinting', '--desubroutinize'], check=True, stderr=subprocess.DEVNULL)
        print(out, os.path.getsize(os.path.join(FONTS, out)) // 1024, 'KB')
open(CHARS, 'w', encoding='utf8').write(chars)
print('収録文字数', len(chars))
