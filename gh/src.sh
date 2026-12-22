cd /home/user/tw-site
P='组卷|菁优|学科网|zujuan|chujuan|jyeoo|zxxk|xkw|21cnjy|二一教育|中考网|百度|baidu|China ?Daily|chinadaily|eguizhou|mydramalist|stheadline|星岛|知乎|zhihu|weibo|微信公众号|公众号|\bSources?:|资料来源|内容来源|题目来源|试题来源|参考来源|来源于网络|网上找|网上查|查到的原文|网络上'
git ls-files | grep -vE '\.(png|jpg|jpeg|gif|webp|svg|mp3|pdf|woff2?|ttf|ico)$' | tr '\n' '\0' | xargs -0 grep -nIoiE ".{0,60}($P).{0,60}" 2>/dev/null | cut -c1-260
