// カブスカウト データファイル
// 毎日夕方の自動収集がこの配列の先頭に1日分を追加します（新しい日付が先頭）。
// 保持は直近10営業日分。それより古いものは削除します。
window.KABU_DATA = [
  {
    "date": "2026-12-10",
    "targetDate": "2026-12-11",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "12月10日の東京市場で日経平均は前日比459円05銭高(+0.77%)の5万9,814円04銭と反発した。前日の米国でSOX指数が+3.29%と反発したのを受けてAI・半導体株に買いが先行し、SBG・ファストリ・アドテスト・イビデン・コナミGの5銘柄で約301円押し上げ、9:19には6万446円まで上昇した。ただ英ネオクラウドのエヌスケールが米アンソロピック向けデータセンター計画を一時停止すると伝わり、10:51には5万9,214円とマイナス圏に沈む場面もあった。後場は底堅く、33業種中27業種が上昇。プライムの売買代金はメジャーSQ前日のロールオーバーもあり7兆6,204億円に膨らみ、グロース250は+2.49%とほぼ高値引けした。 【朝7:00更新】米国株は3指数そろって約3%の急落（NYダウ-1,586ドル、ナスダック-3.03%、SOX-4.69%）。米11月CPIは総合・コアとも予想と一致したが、前日FOMCのタカ派姿勢が改めて意識され、短期金融市場は1月の追加利上げを8割程度織り込んだ。英エヌスケールのデータセンター計画停止によるAIの資金調達懸念と、エヌビディア(-5.46%)の輸出規制を巡る問題も重なり、VIXは26台へ上昇。CME日経先物(円建て)は58,255円、大阪夜間(3月限)は58,300円で引け、現物終値比で1,500円前後のギャップダウン含みとなっている。",
      "points": [
        {
          "label": "日経平均",
          "value": "59,814.04円 (+459.05 / +0.77%)",
          "note": "高値60,446.61(9:19)・安値59,214.55(10:51)。寄与上位SBG・ファストリ・アドテスト・イビデン・コナミG"
        },
        {
          "label": "TOPIX",
          "value": "3,894.61 (+23.72 / +0.61%)",
          "note": "プライムの値上がりは約7割"
        },
        {
          "label": "グロース250",
          "value": "692.59 (+16.82 / +2.49%)",
          "note": "5日ぶり反発・ほぼ高値引け"
        },
        {
          "label": "プライム売買代金",
          "value": "7兆6,204億円",
          "note": "メジャーSQ前日でロールオーバー売買が重なった"
        },
        {
          "label": "NYダウ(前日)",
          "value": "49,148.59ドル (-1,586.58 / -3.13%)",
          "note": "12/10確定値。CPIは予想通りもFOMCのタカ派姿勢・AI資金調達懸念で急落。VIX 26.15"
        },
        {
          "label": "ナスダック(前日)",
          "value": "23,334.34 (-729.04 / -3.03%)",
          "note": "12/10確定値。NVDA-5.46%、AMD-6.94%、MSFT-3.56%。AVGOは決算で+1.99%"
        },
        {
          "label": "S&P500(前日)",
          "value": "7,046.57 (-211.50 / -2.91%)",
          "note": "12/10確定値"
        },
        {
          "label": "SOX(前日)",
          "value": "8,794.95 (-433.19 / -4.69%)",
          "note": "12/10確定値（Yahoo!チャートAPIの終値から計算）。前日の反発分を帳消し"
        },
        {
          "label": "ドル円",
          "value": "161.58円 (12/11 7:02時点)",
          "note": "NY引け161.69（160.96〜161.74）。米短期金利上昇でドル買い、介入警戒も"
        },
        {
          "label": "日経225先物 夜間",
          "value": "58,300円 (-1,730、夜間終値・3月限)",
          "note": "大阪ラージ夜間の引け。現物終値59,814円比で-1,514円"
        },
        {
          "label": "CME日経先物",
          "value": "58,255円 (円建て・6:50) / 58,385円 (ドル建て)",
          "note": "株探6:21時点は58,460円(大証終比-1,570円、-2.62%)。大幅ギャップダウン含み"
        }
      ],
      "outlook": "【朝7:00更新】米株急落(SOX-4.7%)を受けCME・夜間の日経先物は58,300円前後と現物終値より1,500円前後低く、寄り付きはAI・半導体株を中心に売り先行の展開が想定されやすい。メジャーSQで寄りの値幅が大きくなりやすく、SQ値と6万円の大台が意識される。インフォメティス(281A)は10日引け後に増担保規制（11日売買分から）。地合いが弱い中、引け後に好決算を出したタイミー・三井ハイテック・GAテクノ・HiJoJoはPTSで上昇しており、個別物色が続くかが焦点。ドル円は161円台後半で介入警戒感も高い。以下は前日夕方の見方: 12月11日は12月限のメジャーSQ算出日で、寄り付きはSQ値をめぐる売買で荒い値動きになりやすい。最大のイベントは今夜22:30(日本時間)の米11月CPIで、コンセンサスはコア前年比+2.9%・前月比+0.2%。FOMCのドットチャートがタカ派寄りだっただけに、上振れなら追加利上げ観測が強まり株安要因になり得る。夜間の日経先物は小安く、ネオクラウドの資金繰り懸念がAI・半導体株の重荷として残る。国内ではBeyont(674A)のグロース新規上場、アストロスケールHDなど約60社の決算が予定されている。",
      "sources": [
        {
          "label": "株探 大引け",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612101061"
        },
        {
          "label": "株探 明日の株式相場に向けて",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612101105"
        },
        {
          "label": "株探 AI・半導体に売り圧力",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612100614"
        },
        {
          "label": "株探 日経平均",
          "url": "https://kabutan.jp/stock/?code=0000"
        },
        {
          "label": "株探 TOPIX",
          "url": "https://kabutan.jp/stock/?code=0010"
        },
        {
          "label": "株探 グロース250",
          "url": "https://kabutan.jp/stock/?code=0012"
        },
        {
          "label": "株探米国株 SOX",
          "url": "https://us.kabutan.jp/indexes/%5ESOX"
        },
        {
          "label": "株探米国株 NYダウ",
          "url": "https://us.kabutan.jp/indexes/%5EDJI"
        },
        {
          "label": "株探米国株 ナスダック",
          "url": "https://us.kabutan.jp/indexes/%5EIXIC"
        },
        {
          "label": "マネクリ 12/10東京市場まとめ",
          "url": "https://media.monex.co.jp/articles/-/30684"
        },
        {
          "label": "日経平均先物 夜間/CME",
          "url": "https://nikkei225jp.com/cme/"
        },
        {
          "label": "株探 NY株式 12/10",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612110125"
        },
        {
          "label": "株探 米CPI・為替",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612110099"
        },
        {
          "label": "株探 日経225先物夜間",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612110104"
        },
        {
          "label": "株探 信用規制(10日発表)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612110096"
        },
        {
          "label": "Yahoo! SOX日足",
          "url": "https://query1.finance.yahoo.com/v8/finance/chart/%5ESOX?interval=1d&range=5d"
        },
        {
          "label": "Yahoo! CME日経(円建て)",
          "url": "https://query1.finance.yahoo.com/v8/finance/chart/NIY%3DF?interval=1d&range=5d"
        },
        {
          "label": "Yahoo! ドル円",
          "url": "https://query1.finance.yahoo.com/v8/finance/chart/JPY%3DX?interval=1d&range=5d"
        }
      ]
    },
    "themes": [
      "AI・半導体（SOX反発で買い先行も、ネオクラウドのDC計画停止報道で失速）",
      "メジャーSQ・米CPI待ち",
      "VTuber・エンタメ（ANYCOLOR S高・ハピネット）",
      "株主還元・増配（アシックス・三井ハイテック）",
      "AI関連の小型グロース（インフォメティス・モビルス）",
      "量子周辺株の反動（多摩川HD）"
    ],
    "prices": {
      "215A": {
        "close": "1,315",
        "change": "+1.31%",
        "turnover": "30.4億円",
        "margin": "貸借",
        "pts": "1,467円(+11.6%) 夜間終値 00:07"
      },
      "6966": {
        "close": "749",
        "change": "+1.22%",
        "turnover": "16.9億円",
        "margin": "貸借",
        "pts": "780円(+4.1%) 夜間終値 23:58"
      },
      "4088": {
        "close": "3,240",
        "change": "+0.47%",
        "turnover": "13.9億円",
        "margin": "貸借",
        "pts": "3,370円(+4.0%) 夜間終値 23:47"
      },
      "657A": {
        "close": "559",
        "change": "+10.47%",
        "turnover": "15.1億円",
        "margin": "信用",
        "pts": "659円(+17.9%・S高相当) 夜間終値 23:52"
      },
      "3491": {
        "close": "1,372",
        "change": "-1.22%",
        "turnover": "5.5億円",
        "margin": "信用",
        "pts": "1,517円(+10.6%) 夜間"
      },
      "9632": {
        "close": "5,950",
        "change": "+1.02%",
        "turnover": "3.4億円",
        "margin": "信用"
      },
      "9602": {
        "close": "1,894",
        "change": "+1.45%",
        "turnover": "57.2億円",
        "margin": "貸借",
        "pts": "1,920円(+1.4%) 17:35"
      },
      "2695": {
        "close": "1,703",
        "change": "+1.31%",
        "turnover": "6.2億円",
        "margin": "貸借",
        "pts": "1,632.2円(-4.2%) 17:44"
      },
      "6619": {
        "close": "79",
        "change": "-1.25%",
        "turnover": "2.6億円",
        "margin": "貸借",
        "pts": "74.4円(-5.8%) 17:43"
      },
      "3111": {
        "close": "238",
        "change": "+10.19%",
        "turnover": "4.0億円",
        "margin": "信用",
        "pts": "272円(+14.3%) 夜間"
      },
      "5032": {
        "close": "3,400",
        "change": "S高 +17.24%",
        "turnover": "121.5億円",
        "margin": "貸借",
        "pts": "3,406円 17:33"
      },
      "281A": {
        "close": "510",
        "change": "S高 +18.60%",
        "turnover": "33.1億円",
        "margin": "規制中",
        "pts": "491円 17:45"
      },
      "4370": {
        "close": "350",
        "change": "S高 +29.63%",
        "turnover": "0.8億円",
        "margin": "信用",
        "pts": "368円 17:46"
      },
      "5132": {
        "close": "1,176",
        "change": "S安 -20.33%",
        "turnover": "6.6億円",
        "margin": "貸借",
        "pts": "1,170円 17:20"
      },
      "7552": {
        "close": "6,960",
        "change": "+8.58%",
        "turnover": "38.9億円",
        "margin": "貸借"
      },
      "7936": {
        "close": "4,344",
        "change": "+4.47%",
        "turnover": "207.2億円",
        "margin": "貸借",
        "pts": "4,310.5円 17:33"
      },
      "9984": {
        "close": "3,458",
        "change": "+4.79%",
        "turnover": "3,304.5億円",
        "margin": "貸借",
        "pts": "3,442円 17:45"
      },
      "285A": {
        "close": "9,526",
        "change": "+1.59%",
        "turnover": "不明",
        "margin": "貸借",
        "pts": "9,480円 17:44"
      },
      "5801": {
        "close": "2,122.5",
        "change": "+3.76%",
        "turnover": "922.6億円",
        "margin": "貸借",
        "pts": "2,106円 17:45"
      },
      "4819": {
        "close": "1,938",
        "change": "-11.83%",
        "turnover": "17.4億円",
        "margin": "貸借"
      },
      "6058": {
        "close": "2,091",
        "change": "+7.95%",
        "turnover": "25.9億円",
        "margin": "貸借"
      },
      "6838": {
        "close": "1,061",
        "change": "-7.66%",
        "turnover": "60.2億円",
        "margin": "信用",
        "pts": "1,050.1円 17:42"
      },
      "673A": {
        "close": "1,070",
        "change": "-9.01%",
        "turnover": "38.9億円",
        "margin": "信用",
        "pts": "1,079円 17:43"
      },
      "2216": {
        "close": "1,150",
        "change": "+5.50%",
        "turnover": "1.1億円",
        "margin": "貸借",
        "pts": "1,450円 17:44"
      },
      "3563": {
        "close": "5,843",
        "change": "+5.66%",
        "turnover": "251.1億円",
        "margin": "貸借"
      },
      "8035": {
        "close": "8,025",
        "change": "-0.66%",
        "turnover": "1,953.1億円",
        "margin": "貸借",
        "pts": "8,005円 17:44"
      }
    },
    "plans": {
      "note": "【朝7:00更新】米株が約3%急落しCME日経先物は58,255円と大幅GD含み。地合い悪化を受け買いプランの自信度を全て引き下げた（特に半導体関連の三井ハイテック）。4銘柄とも夜間に信用規制の発表はなく、PTS水準でも100株100万円以内。以下は前日夕方の見立て: メジャーSQ算出日で寄り付きは荒れやすく、今夜の米CPIの結果次第で地合いが大きく振れる。AI・半導体はネオクラウド懸念が残るため、指数に左右されにくい個別の決算・提携材料を中心に組んだ。資金・流動性ルールを満たす候補が限られるため、買い3件＋見送り1件の4件とした。",
      "items": [
        {
          "rank": 1,
          "code": "215A",
          "name": "タイミー",
          "side": "buy",
          "stance": "好決算GU想定・寄り後の値固め確認",
          "confidence": "中",
          "confidenceScore": 54,
          "basis": "2Q経常+93.9%の好決算 × PTS+8.1% × 売買代金30億円超・貸借",
          "scenario": "8-10月期の経常利益は前年同期比93.9%増の31.7億円で、上期の通期進捗率は54.6%と高い。PTSは夜間終値1,467円(+11.6%)まで買われた。【朝更新】米株急落で全体はGD含みのため、GU後に地合いの売りに押されず値を固められるかが焦点。寄り天への警戒度は前夜より高い。",
          "entry": "寄り値が1,420〜1,470円(PTS夜間終値前後)なら、寄り後5〜15分の初押しで始値付近を維持したのを確認してから。+12%(1,473円)超の大幅GUなら追わない。",
          "invalidation": "始値を明確に割り込み、1,420円(PTS夜間終値比-3%)を下回ったら撤退。前日終値からのGU幅を半分以上埋めたらシナリオ無効。",
          "risk": "好決算の織り込みで寄り天になるリスク。メジャーSQ・米CPI次第でグロース株全体が売られる可能性。"
        },
        {
          "rank": 2,
          "code": "6966",
          "name": "三井ハイテック",
          "side": "buy",
          "stance": "上方修正・増配の小幅GU・押し目確認",
          "confidence": "中",
          "confidenceScore": 44,
          "basis": "経常200→235億円の上方修正・増配 × X言及集中 × PTS+3.7%・貸借",
          "scenario": "今期の経常利益を200億円から235億円へ上方修正し4期ぶり最高益見通し、年間配当も20円に増額。Xでも言及が集中しPTSは夜間終値780円(+4.1%)。【朝更新】SOX-4.7%と半導体関連に逆風で、好材料でもGU幅を削られる展開を想定しスコアを下げた。来期減益を懸念する声もある。",
          "entry": "寄り値が770〜790円なら、寄り後の初押しで始値を維持したのを確認してから。800円超のGUなら追わない。",
          "invalidation": "前日終値749円を割り込んだら撤退（GUを全部埋めたらシナリオ無効）。",
          "risk": "売買代金16.9億円と1・2位の目安(30億円)に届かず、寄りで滑る可能性。直後のPTS反応が鈍く、材料出尽くしの売りが出るリスク。"
        },
        {
          "rank": 3,
          "code": "4088",
          "name": "エア・ウォーター",
          "side": "buy",
          "stance": "伊藤忠と資本業務提携・希薄化との綱引き",
          "confidence": "中",
          "confidenceScore": 42,
          "basis": "伊藤忠と資本業務提携(筆頭株主化) × PTS+4.0% × 貸借",
          "scenario": "伊藤忠商事を割当先とする第三者割当増資(1株3,060円、約524.9億円、希薄化約7.47%)と資本業務提携を発表。伊藤忠が筆頭株主となる見込みで、PTSは夜間終値3,370円(+4.0%)。提携評価が勝ってGUを維持できるかが焦点。【朝更新】全体安の中で希薄化売りが出やすく、スコアを下げた。",
          "entry": "寄り値が3,330〜3,400円なら、寄り後5〜15分で始値付近を維持したのを確認してから。寄りから下押しが続く場合は見送り。",
          "invalidation": "3,280円(GU幅の大半を埋める水準)を下回ったら撤退。",
          "risk": "割当価格3,060円は前日終値比5.12%ディスカウントで、希薄化を嫌気した売りが出る可能性。当日の売買代金は13.9億円と小さめ。"
        },
        {
          "rank": 4,
          "code": "657A",
          "name": "HiJoJo Partners",
          "side": "avoid",
          "stance": "PTSでS高・思惑過熱で見送り",
          "confidence": "低",
          "confidenceScore": 26,
          "basis": "今期経常4.4倍予想 × PTS+17.9%(S高) × X話題（煽り混じり）",
          "scenario": "今期経常利益を前期比4.4倍の78.3億円と予想し、PTSでS高659円をつけた。ただ利益の多くが投資先(SpaceX・OpenAI等)関連の成功報酬・売却益に依存し持続性を疑問視する声もあり、上場間もない小型株で値動きが荒い。寄りの特別気配後に乱高下する展開を想定し、見送りが基本。",
          "entry": "見送り。参加する場合でも寄り後30分以上たって値動きが落ち着いてから。",
          "invalidation": "寄り後に始値を上回って値を固め、出来高を伴って高値更新が続くなら見送り判断は外れ。",
          "risk": "信用銘柄(非貸借)で売りは不可。特別気配で寄りが遅れ、寄った後の乱高下で損失が膨らむリスク。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "215A",
            "name": "タイミー",
            "tag": "好決算",
            "direction": "up",
            "headline": "8-10月期の経常利益が前年同期比93.9%増の31.7億円に拡大",
            "detail": "上期(5-10月)の経常利益は50.5億円で、通期計画92.6億円(中央値)に対する進捗率は54.6%。2Qの営業利益率は17.4%から27.8%に上昇した。PTSは1,421.5円で終値比+8.1%。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/stock/news?code=215A&b=k202612100036"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=215A"
              }
            ]
          },
          {
            "code": "6966",
            "name": "三井ハイテック",
            "tag": "上方修正・増配",
            "direction": "up",
            "headline": "今期経常を200億→235億円に上方修正し4期ぶり最高益見通し、配当も1円増額",
            "detail": "3Q累計(2-10月)の経常利益は前年同期比83.4%増の190億円、8-10月期は29.7%増の56.8億円。年間配当は19円→20円。PTSは777円で終値比+3.7%。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/stock/news?code=6966&b=k202612100021"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=6966"
              }
            ]
          },
          {
            "code": "4088",
            "name": "エア・ウォーター",
            "tag": "資本業務提携",
            "direction": "up",
            "headline": "伊藤忠商事と資本業務提携、伊藤忠を割当先とする第三者割当増資を実施",
            "detail": "払込金額は1株3,060円（前日終値比5.12%ディスカウント）、総額約524.9億円、希薄化約7.47%。伊藤忠は野村絢氏らから1,387万株も相対取得し筆頭株主となる見込み。PTSは3,369円で終値比+4.0%。",
            "sources": [
              {
                "label": "適時開示PDF",
                "url": "https://tdnet-pdf.kabutan.jp/20261210/140120261210594190.pdf"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=4088"
              }
            ]
          },
          {
            "code": "657A",
            "name": "HiJoJo Partners",
            "tag": "最高益予想",
            "direction": "up",
            "headline": "今期経常を前期比4.4倍の78.3億円と予想、3期連続最高益見通し",
            "detail": "26年10月期の経常利益は17.7億円。PTSは659円で終値比+17.9%（PTS値上がり率上位）。当日も+10.47%と上昇済み。信用銘柄(非貸借)。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/stock/news?code=657A&b=k202612100011"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=657A"
              }
            ]
          },
          {
            "code": "3491",
            "name": "GA technologies",
            "tag": "最高益・増配",
            "direction": "up",
            "headline": "今期最終25%増の74.5億円予想で5期連続最高益、年間配当は5円増の18円",
            "detail": "26年10月期の最終利益は54.1%増の59.5億円。PTSは1,500円で終値比+9.3%。当日の売買代金は5.5億円と10億円未満。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/stock/news?code=3491&b=k202612100030"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=3491"
              }
            ]
          },
          {
            "code": "9632",
            "name": "スバル興業",
            "tag": "TOB",
            "direction": "up",
            "headline": "前田道路が1株7,824円でTOB、会社は賛同・応募推奨",
            "detail": "TOB価格は終値5,950円を約31.5%上回る。買付期間は12/11〜2027/2/2。期末は無配に修正。売買代金3.4億円と小さく、翌朝はS高気配に張り付く可能性が高くデイトレ向きではない。",
            "sources": [
              {
                "label": "適時開示PDF",
                "url": "https://tdnet-pdf.kabutan.jp/20261210/140120261210594169.pdf"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=9632"
              }
            ]
          },
          {
            "code": "9602",
            "name": "東宝",
            "tag": "子会社株式譲渡",
            "direction": "watch",
            "headline": "子会社スバル興業の株式を前田道路へ譲渡（TOB・自己株取得スキーム）",
            "detail": "スバル興業による東宝保有分の自己株取得価格は1株5,478円。PTSは1,920円で終値比+1.4%。売却益の規模は不明。",
            "sources": [
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=9602"
              }
            ]
          },
          {
            "code": "2695",
            "name": "くら寿司",
            "tag": "減益予想",
            "direction": "down",
            "headline": "今期経常は前期比65.8%減の17億円予想で3期連続減益見通し",
            "detail": "26年10月期の経常利益は19.5%減の49.7億円。8-10月期は2.5倍の15億円に改善。PTSは1,632.2円で終値比-4.2%。売買代金6.2億円。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/stock/news?code=2695&b=k202612100022"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=2695"
              }
            ]
          },
          {
            "code": "6619",
            "name": "ダブル・スコープ",
            "tag": "下方修正",
            "direction": "down",
            "headline": "今期経常赤字を44億円→92億円に拡大修正",
            "detail": "8-10月期の経常損益は32.2億円の赤字。特別損失も計上。PTSは74.4円で終値比-5.8%。低位・薄商い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/stock/news?code=6619&b=k202612100027"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=6619"
              }
            ]
          },
          {
            "code": "3111",
            "name": "オーミケンシ",
            "tag": "大幅上方修正",
            "direction": "watch",
            "headline": "今期最終利益を12倍に上方修正、PTSでS高",
            "detail": "株探の【サプライズ決算】に掲載。修正後の金額は不明。PTSは280円で終値比+17.6%。売買代金4.0億円の低位小型株で流動性が低い。",
            "sources": [
              {
                "label": "株探 サプライズ決算",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612101065"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=3111"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "5032",
            "name": "ANYCOLOR",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "上期決算と同時に通期予想・配当を上方修正しS高で引け",
            "detail": "通期営業利益予想を180〜200億円から230億円へ、年間配当を62円→80円に引き上げ。寄りは特別気配で9:16(3,280円)、13:35にS高3,400円をつけそのまま引け。比例配分かどうかは不明。売買代金121.5億円。",
            "sources": [
              {
                "label": "株探 S高/S安 引け",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612100915"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=5032"
              }
            ]
          },
          {
            "code": "281A",
            "name": "インフォメティス",
            "tag": "ストップ高",
            "direction": "watch",
            "headline": "AI関連として2日連続でS高一覧に掲載",
            "detail": "本日固有の開示は確認できず材料は不明。12:41にS高510円で引け。売買代金33.1億円。PTSは491円と終値を約3.7%下回る。",
            "sources": [
              {
                "label": "株探 S高/S安 引け",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612100915"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=281A"
              }
            ]
          },
          {
            "code": "4370",
            "name": "モビルス",
            "tag": "ストップ高",
            "direction": "watch",
            "headline": "AI関連として大引け直前にS高",
            "detail": "材料は不明。15:20にS高350円で引け。売買代金0.8億円と薄商い。PTSは368円。",
            "sources": [
              {
                "label": "株探 S高/S安 引け",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612100915"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=4370"
              }
            ]
          },
          {
            "code": "5132",
            "name": "pluszero",
            "tag": "ストップ安",
            "direction": "down",
            "headline": "26年10月期が従来予想を下回りS安",
            "detail": "12/9引け後の決算で従来予想から下振れ。10:47にS安1,176円で引け。売買代金6.6億円。PTSは1,170円。",
            "sources": [
              {
                "label": "株探 急落記事",
                "url": "https://kabutan.jp/stock/news?code=5132&b=n202612100489"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=5132"
              }
            ]
          },
          {
            "code": "7552",
            "name": "ハピネット",
            "tag": "大幅続伸",
            "direction": "up",
            "headline": "Sonny Angelのドリームズ子会社化を発表し大幅続伸",
            "detail": "ドリームズの売上高は26/2期54億円と急拡大。高値6,980円(14:34)で高値圏引け。売買代金38.9億円。PTS取引は確認できず。",
            "sources": [
              {
                "label": "株探 本日の注目個別銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612101025"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=7552"
              }
            ]
          },
          {
            "code": "7936",
            "name": "アシックス",
            "tag": "大幅反発",
            "direction": "up",
            "headline": "増配と1,500万株の自社株消却で大幅反発",
            "detail": "期末配当を24円→30円に増配、12/30に自己株1,500万株を消却。高値4,370円(14:57)で高値圏引け。売買代金207.2億円。PTSは4,310.5円。",
            "sources": [
              {
                "label": "株探 本日の注目個別銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612101025"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=7936"
              }
            ]
          },
          {
            "code": "9984",
            "name": "ソフトバンクグループ",
            "tag": "活況・大型",
            "direction": "watch",
            "headline": "一時+10%まで買われたがエヌスケール報道で伸び悩み",
            "detail": "朝はAI関連が堅調に始まったが、英エヌスケールのアンソロピック向けDC計画停止報道で上げ幅を縮小。終値+4.79%、売買代金3,304.5億円。",
            "sources": [
              {
                "label": "株探 AI・半導体に売り圧力",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612100614"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=9984"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアHD",
            "tag": "活況1位",
            "direction": "watch",
            "headline": "約定回数・売買代金首位。日中マイナス圏に沈んだ後に小幅高で引け",
            "detail": "ネオクラウドの資金繰り懸念で一時マイナス圏。終値9,526円で100株約95万円と建て枠ぎりぎりの水準。PTSは9,480円。",
            "sources": [
              {
                "label": "株探 活況ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=285A"
              }
            ]
          },
          {
            "code": "5801",
            "name": "古河電気工業",
            "tag": "データセンター関連",
            "direction": "up",
            "headline": "フジクラが失速する中で+3.8%と堅調",
            "detail": "活況ランキング6位、売買代金922.6億円。PTSは2,106円と終値を下回る。",
            "sources": [
              {
                "label": "株探 活況ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=5801"
              }
            ]
          },
          {
            "code": "4819",
            "name": "デジタルガレージ",
            "tag": "急落",
            "direction": "down",
            "headline": "カカクコムTOBを巡る売却益・還元期待が後退し急落",
            "detail": "EQTがカカクコムへのTOB価格を引き上げKDDIと合意したと伝わり、DGがカカクコム株を継続保有する形が濃厚に。売買代金17.4億円。",
            "sources": [
              {
                "label": "株探 本日の注目個別銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612101025"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=4819"
              }
            ]
          },
          {
            "code": "6058",
            "name": "ベクトル",
            "tag": "大幅反発",
            "direction": "watch",
            "headline": "社長辞任で悪材料出尽くしとの見方から反発",
            "detail": "自社株を担保にした借入が直近急落の要因とみられていた。高値2,118円、売買代金25.9億円。",
            "sources": [
              {
                "label": "株探 本日の注目個別銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612101025"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=6058"
              }
            ]
          },
          {
            "code": "6838",
            "name": "多摩川ホールディングス",
            "tag": "反落",
            "direction": "down",
            "headline": "前日S高（量子周辺株）の反動で下落",
            "detail": "本日の新たな材料は確認できず。朝に1,235円まで買われた後1,011円まで売られた。売買代金60.2億円。PTSは1,050.1円。",
            "sources": [
              {
                "label": "株探 値下がり率",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=6838"
              }
            ]
          },
          {
            "code": "673A",
            "name": "NOTA",
            "tag": "IPO2日目",
            "direction": "down",
            "headline": "12/9上場のIPO、2日目も売られ1,070円",
            "detail": "初値1,337円（公開価格比-6.5%）。トヨタ・インベンション・パートナーズの5%超保有の大量保有報告が出たが下落。売買代金38.9億円。",
            "sources": [
              {
                "label": "株探 ニュース",
                "url": "https://kabutan.jp/stock/news?code=673A"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=673A"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "6966",
            "name": "三井ハイテック",
            "tag": "X話題",
            "direction": "up",
            "headline": "3度目の上方修正・増配にXで言及が集中",
            "detail": "@hatamaru8・@kessan__numbers・@kabu_dane などが修正内容を投稿し、@kabuevangelist が明日の注目銘柄に挙げた。一方 @haruto_aiba は来期減益予想を懸念材料に挙げ、直後のPTS反応は鈍かった。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E4%B8%89%E4%BA%95%E3%83%8F%E3%82%A4%E3%83%86%E3%83%83%E3%82%AF"
              }
            ]
          },
          {
            "code": "5032",
            "name": "ANYCOLOR",
            "tag": "X話題・S高",
            "direction": "up",
            "headline": "上方修正でS高張り付き、主なS高銘柄として多数言及",
            "detail": "@tommy6519 らがS高の材料として業績・配当の上方修正を紹介。@pankun6741 は「決算への反応が以前より弱い」と懐疑的。ファンド保有の話は未確認情報。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98%20%E6%9C%AC%E6%97%A5"
              }
            ]
          },
          {
            "code": "657A",
            "name": "HiJoJo Partners",
            "tag": "X話題・PTS S高",
            "direction": "up",
            "headline": "上場後初の本決算で大幅増益予想、夜間PTSでS高",
            "detail": "@KEN_SHI_412・@xRINGx が業績予想を紹介、@stock_pts がPTS S高を投稿。@taaffeite_ は投資先関連の成功報酬依存で持続性に懸念。小型株のため思惑・煽り混じりに注意。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=HiJoJo"
              }
            ]
          },
          {
            "code": "281A",
            "name": "インフォメティス",
            "tag": "X話題・S高",
            "direction": "watch",
            "headline": "S高引けもPTSは491円と引け値を下回る",
            "detail": "@atigude1129 は引け前にS高が剥がれて510円で利確したと投稿。材料はポストからは特定できず不明。値動きが荒い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=PTS%20%E3%82%B9%E3%83%88%E3%83%83%E3%83%97%E9%AB%98"
              }
            ]
          },
          {
            "code": "3111",
            "name": "オーミケンシ",
            "tag": "X話題・PTS S高",
            "direction": "watch",
            "headline": "業績修正で引け後PTSがS高、ただし流動性は低い",
            "detail": "@stock_pts・@miraclemasui がPTS S高を投稿、@kabuevangelist が明日の注目銘柄に挙げた。時価総額約20億円の低位小型株。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "2216",
            "name": "カンロ",
            "tag": "PTS S高",
            "direction": "watch",
            "headline": "夜間PTSでS高1,450円、材料は不明",
            "detail": "@stock_pts がPTS S高を投稿。本日の開示で材料は確認できず。当日の売買代金は約1.1億円と非常に少なく、薄商いで付いた値の可能性。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=PTS%20%E3%82%B9%E3%83%88%E3%83%83%E3%83%97%E9%AB%98"
              }
            ]
          },
          {
            "code": "3563",
            "name": "FOOD & LIFE COMPANIES",
            "tag": "X話題",
            "direction": "up",
            "headline": "5%超高の高値引けで明日の注目銘柄に挙げる投稿",
            "detail": "@toa1999 が高値引けとVWAPを根拠に注目銘柄に挙げた。新たな材料は確認できず不明。売買代金251.1億円。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%87%E3%82%A4%E3%83%88%E3%83%AC%20%E9%8A%98%E6%9F%84"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=3563"
              }
            ]
          },
          {
            "code": "8035",
            "name": "東京エレクトロン",
            "tag": "X話題",
            "direction": "watch",
            "headline": "米半導体の動向次第で明日の方向が決まるとの見方",
            "detail": "@eo21039 はBroadcom決算で翌日の値動きが決まると投稿。@tai_daytrade は12/10の半導体は寄り天からのショートが正解だったと振り返り。宣伝色の強い投稿も混じる。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=8035"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-09",
    "targetDate": "2026-12-10",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "12月9日の東京市場で日経平均は前日比657円34銭安(-1.10%)の5万9,354円99銭と反落し、再び6万円を割り込んだ。前日の米国でSOX指数が3日続落しエヌビディア安も続いたことから、東京エレクトロン・アドバンテストの2銘柄だけで約631円を押し下げ、キオクシア・KOKUSAI・レーザーテックなど半導体株が総崩れとなった。一方で任天堂・NEC・リクルートなどソフトウェア・ゲーム・サービス株に資金が移り、プライムの値上がりは801銘柄と値下がり706銘柄を上回った。グロース250は-1.29%で4日続落、プライムの売買代金は6兆8,825億円と11/26以来9営業日ぶりの低水準で、FOMCを控えた様子見ムードだった。 【朝7:00更新】FOMCは予想通り0.25%利上げ。ドットチャートは27年末中央値4.625%と予想より高くややタカ派だったが、米10年債利回りは4.937%へ低下。NYダウ・ナスダックは横ばいで引けた一方、SOX指数は+3.29%と反発し、CME日経先物は60,585円(大証終比+1,335円)まで上昇した。",
      "points": [
        {
          "label": "日経平均",
          "value": "59,354.99円 (-657.34 / -1.10%)",
          "note": "始値59,556.19/高値59,657.64/安値59,111.52。一時900円超安。東エレク・アドバンテストの2銘柄で約631円の押し下げ"
        },
        {
          "label": "TOPIX",
          "value": "3,870.89 (-22.35 / -0.57%)",
          "note": "高値3,886.24/安値3,857.48。日経平均より下げは小さい"
        },
        {
          "label": "グロース250",
          "value": "675.77 (-8.84 / -1.29%)",
          "note": "4日続落。東証グロース市場指数は860.78(-10.71)。値上がり216・値下がり325"
        },
        {
          "label": "売買代金",
          "value": "6兆8,825億円 (東証プライム)",
          "note": "9営業日ぶりの低水準。値上がり801・値下がり706・変わらず44"
        },
        {
          "label": "業種",
          "value": "上位: その他製品+3.23%・水産農林+1.98%・サービス+1.57% / 下位: 銀行-2.56%・非鉄-2.22%・電気機器-1.64%",
          "note": "33業種中、上昇13・下落20"
        },
        {
          "label": "NYダウ(前日)",
          "value": "50,735.17ドル (-3.63 / -0.01%)",
          "note": "12/9。FOMC後に一時500ドル超安も終盤に前日付近まで戻す（株探 NY時間16:27時点）"
        },
        {
          "label": "ナスダック(前日)",
          "value": "24,063.38 (+37.27 / +0.16%)",
          "note": "12/9。SOX指数は9,228(+3.29%)と4日ぶり反発、マイクロン+11.1%・エヌビディア+2.3%（Yahoo!Finance）"
        },
        {
          "label": "S&P500(前日)",
          "value": "7,258.07 (+0.99 / +0.01%)",
          "note": "12/9。FOMCは0.25%利上げ(4.00〜4.25%)。米10年債利回りは4.937%へ低下"
        },
        {
          "label": "ドル円",
          "value": "161.05円前後",
          "note": "12/10朝6:46時点(株探)。FOMC後に上下動、ややタカ派も米金利低下で161円台を維持"
        },
        {
          "label": "CME日経先物",
          "value": "60,585円 (大証終比 +1,335 / +2.21%)",
          "note": "12/10朝6:27時点(株探)。大証夜間も2時時点で60,020円(+770)。寄りは6万円台回復のギャップアップ含み"
        }
      ],
      "outlook": "【朝7:00更新】CME日経先物が大証終比+1,335円の60,585円まで上がっており、寄りは6万円台回復のギャップアップが基本線。前日に売られた半導体(SOX+3.29%・マイクロン+11%)の買い戻しが先行しやすく、前日のゲーム・ソフトウェアへの資金シフトが一服する可能性がある。寄り付き前に法人企業景気予測調査・11月企業物価指数、今夜は米11月CPI、明日12/11はメジャーSQで、GU後の寄り天・値幅の荒さには注意。",
      "sources": [
        {
          "label": "株探 東京株式（大引け）12/9",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612090971"
        },
        {
          "label": "株探/フィスコ 相場概況 12/9",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612090910"
        },
        {
          "label": "株探 グロース市況 12/9",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612091042"
        },
        {
          "label": "株探 業種別騰落 大引け",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612090843"
        },
        {
          "label": "株探 米国市場データ 12/8",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612090126"
        },
        {
          "label": "株探 東京為替 12/9",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612090966"
        },
        {
          "label": "株探 明日の株式相場に向けて 12/9",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612091078"
        },
        {
          "label": "株探 日経225先物 夜間寄り付き",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612091050"
        },
        {
          "label": "株探 米国株概況 12/9(FOMC)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202612100104"
        },
        {
          "label": "みんかぶ NY時間に伝わった発言・ニュース 12/10",
          "url": "https://fx.minkabu.jp/news/386723"
        },
        {
          "label": "Yahoo!Finance SOX指数",
          "url": "https://finance.yahoo.com/quote/%5ESOX/"
        }
      ]
    },
    "themes": [
      "量子暗号(QKD)・耐量子暗号(PQC)",
      "サイバーセキュリティ",
      "ゲーム・コンテンツ(政府成長戦略)",
      "ソフトウェア・ITサービスへの資金シフト",
      "フィジカルAI・ロボット",
      "半導体・メモリー(売られた側)",
      "AIエージェント・AIO"
    ],
    "prices": {
      "5032": {
        "close": "2,900",
        "change": "-0.45%",
        "turnover": "23.5億円",
        "margin": "貸借",
        "pts": "3,203円(+10.4%) 23:59"
      },
      "7936": {
        "close": "4,158",
        "change": "-0.02%",
        "turnover": "133.7億円",
        "margin": "貸借",
        "pts": "4,280円(+2.9%) 23:47"
      },
      "7552": {
        "close": "6,410",
        "change": "+0.79%",
        "turnover": "14.6億円",
        "margin": "貸借"
      },
      "7806": {
        "close": "5,810",
        "change": "-0.68%",
        "turnover": "12.4億円",
        "margin": "貸借"
      },
      "2371": {
        "close": "3,740",
        "change": "+0.03%",
        "turnover": "4.3億円",
        "margin": "貸借"
      },
      "4387": {
        "close": "不明",
        "change": "不明",
        "turnover": "1百万円"
      },
      "2751": {
        "close": "3,575",
        "change": "-0.69%",
        "turnover": "36百万円",
        "margin": "貸借"
      },
      "2217": {
        "close": "1,391",
        "change": "+0.14%",
        "turnover": "36百万円",
        "margin": "貸借"
      },
      "5132": {
        "close": "1,476",
        "change": "-2.96%",
        "turnover": "1.0億円",
        "margin": "貸借"
      },
      "9235": {
        "close": "315",
        "change": "+14.55%",
        "turnover": "2.1億円",
        "margin": "現物"
      },
      "6838": {
        "close": "1,149",
        "change": "S高 +15.02%",
        "turnover": "50.9億円",
        "margin": "信用",
        "pts": "1,178.6円(+2.6%) 1:32"
      },
      "2459": {
        "close": "107",
        "change": "S高 +38.96%",
        "turnover": "13百万円",
        "margin": "信用"
      },
      "504A": {
        "close": "490",
        "change": "S高 +19.51%",
        "turnover": "23百万円",
        "margin": "現物"
      },
      "4582": {
        "close": "105",
        "change": "+34.62%",
        "turnover": "80.6億円",
        "margin": "信用"
      },
      "441A": {
        "close": "277",
        "change": "-12.06%",
        "turnover": "50.5億円",
        "margin": "貸借"
      },
      "4587": {
        "close": "847",
        "change": "-18.40%",
        "turnover": "49.1億円",
        "margin": "貸借"
      },
      "4395": {
        "close": "816",
        "change": "S安 -15.53%",
        "turnover": "16.9億円",
        "margin": "信用"
      },
      "8035": {
        "close": "8,078",
        "change": "-8.03%",
        "turnover": "1998.0億円",
        "margin": "貸借"
      },
      "7974": {
        "close": "8,906",
        "change": "+6.01%",
        "turnover": "1218.5億円",
        "margin": "貸借"
      },
      "6182": {
        "close": "395",
        "change": "-0.75%",
        "turnover": "12百万円",
        "margin": "貸借"
      },
      "285A": {
        "close": "9,377",
        "change": "-5.68%",
        "turnover": "11349.0億円",
        "margin": "貸借",
        "pts": "9,990円(+6.5%) 5:08"
      },
      "6387": {
        "close": "6,130",
        "change": "-5.26%",
        "turnover": "76.9億円",
        "margin": "信用"
      },
      "6594": {
        "close": "1,714",
        "change": "+8.41%",
        "turnover": "164.5億円",
        "margin": "貸借"
      },
      "6857": {
        "close": "26,760",
        "change": "-4.55%",
        "turnover": "4614.6億円",
        "margin": "貸借"
      },
      "6315": {
        "close": "2,518",
        "change": "-5.34%",
        "turnover": "97.7億円",
        "margin": "貸借"
      }
    },
    "plans": {
      "note": "FOMC結果（日本時間12/10午前4時）とその後の米半導体株の反応が寄り付きの最大の分岐点。半導体は前日に総崩れとなった一方、ゲーム・ソフトウェア・サービスへの資金シフトが鮮明で、翌朝は引け後の好材料（ANYCOLOR・アシックス）と量子暗号テーマ（多摩川HD）の継続性を見る。資金ルール（終値10,000円以下・売りは貸借のみ・信用規制なし）と流動性ルールを満たす銘柄に絞った結果、引け後材料の大半は売買代金10億円未満で除外となり、プランは4件とした。 【朝7:00更新】FOMC後にSOX指数が+3.29%と反発し、キオクシアは夜間PTSが9,990円(+6.5%)まで上昇。売りプランの前提（米半導体安の継続）が崩れ、無効化条件（前日比+3%超のGU）に当たるうえ寄り値で100株100万円の資金枠を超える可能性があるため、売りプランから外して3件とした。",
      "items": [
        {
          "rank": 1,
          "code": "7936",
          "name": "アシックス",
          "side": "buy",
          "stance": "増配＋自社株消却・小幅GU後の押し目確認",
          "confidence": "中",
          "confidenceScore": 62,
          "basis": "引け後の増配(年間50円)・自社株1,500万株消却 × 夜間PTS+2.2% × 当日売買代金133.7億円の高流動性 × 朝時点PTS 4,280円(+2.9%)",
          "scenario": "株主還元の上乗せで小幅ギャップアップが基本シナリオ。売買代金が大きく寄りで値は付きやすいが、増配・消却は業績材料ではないため上値は地合い次第。寄り後に前日終値(4,158円)より上を維持できるかを確認する。 【朝更新】PTSは4,280円(+2.9%)まで上昇し、CME先物高で地合いは追い風。",
          "entry": "寄り値がPTS水準(4,249円)近辺〜+3%以内なら、寄り後5〜15分の押しで4,200円台を維持したのを確認してから。寄りから+4%超の大幅GUなら追わない。",
          "invalidation": "前日終値4,158円を明確に割り込んだら撤退。寄り値から-1%で機械的に撤退。",
          "risk": "FOMC後の米株・ドル円急変で地合いが崩れると材料が打ち消される。消却は希薄化懸念の払しょくが主目的で、寄り天になりやすい。100株41.6万円前後で資金枠内。"
        },
        {
          "rank": 2,
          "code": "5032",
          "name": "ANYCOLOR",
          "side": "buy",
          "stance": "上方修正・増配でGU想定・寄り後の値固め確認",
          "confidence": "中",
          "confidenceScore": 60,
          "basis": "2Q経常55%増・通期営業益230億円へ上方修正・年80円へ増配 × 夜間PTS 3,203円(+10.4%、23:59時点) × X話題（@kabuevangelist 他）の3系統で重複",
          "scenario": "決算・上方修正・増配の3点セットで大幅ギャップアップが基本シナリオ。PTSで既に+11%買われており、寄り値が高いほど利益確定売りが出やすい。寄り後に始値を保てるかが分かれ目。 【朝更新】地合いは改善したが、半導体への資金回帰で前日のソフトウェア・エンタメ物色が一服する可能性も。",
          "entry": "寄り値が3,150〜3,250円(PTS近辺)なら、寄り後の初押しで始値付近を維持したのを確認してから。始値を割り込んだまま戻らなければ見送り。",
          "invalidation": "始値から-2%、または3,100円割れで撤退。",
          "risk": "当日の売買代金は23.5億円と30億円未満で、寄りの板がやや薄い。PTSで織り込み済みなら寄り天になりやすく、Xでは来期見通しを弱いとする声もある。100株32万円前後で資金枠内。"
        },
        {
          "rank": 3,
          "code": "6838",
          "name": "多摩川ホールディングス",
          "side": "buy",
          "stance": "量子暗号テーマの続伸狙い・寄り天警戒",
          "confidence": "中",
          "confidenceScore": 42,
          "basis": "QKDテーマでS高引け(配分なし・売買代金50.9億円) × 株探『明日の株式相場に向けて』で主役扱い × X言及多数 × 夜間PTS1,177円(+2.4%)",
          "scenario": "テーマ物色の継続でギャップアップから始まる可能性が高いが、業績の裏付けは乏しく、前日S高の翌日は寄り天も多い。寄り後の最初の押しで買いが続くかを見る。 【朝更新】PTSは1,178.6円(+2.6%、1:32時点)。半導体反発で資金がテーマ小型株から主力に戻る場合は勢いが鈍りやすく、スコアを45→42に引き下げ。",
          "entry": "寄りでは飛びつかず、寄り後5〜10分で始値を上回って推移し、押しても前日終値1,149円を割らないことを確認してから。",
          "invalidation": "前日終値1,149円割れ、または始値から-3%で撤退。",
          "risk": "テーマ先行の思惑で、過熱感から利益確定売りが急増しやすい。信用区分は「信用」（買いのみ可）で、急騰が続くと日々公表・増担保など信用規制がかかる可能性がある（12/10朝時点でも株探で規制の表示なし）。値幅が荒い小型株。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "5032",
            "name": "ANYCOLOR",
            "tag": "上方修正・増配",
            "direction": "up",
            "headline": "上期経常55%増(8-10月期)、通期営業利益予想を180億〜200億円→230億円へ上方修正し、年間配当も62円→80円に増額。",
            "detail": "8-10月期(2Q)の経常利益は前年同期比55.0%増の63.2億円。通期売上高予想も560億〜600億円→625億円に引き上げ（イベント・グッズ販売が想定超）。夜間PTSは3,228円(17:42)で終値2,900円比+11.3%。当日の売買代金は約23.5億円。",
            "sources": [
              {
                "label": "株探（決算）",
                "url": "https://kabutan.jp/stock/news?code=5032&b=k202612090008"
              },
              {
                "label": "株探（材料）",
                "url": "https://kabutan.jp/stock/news?code=5032&b=n202612090970"
              },
              {
                "label": "株探 PTS",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612091079"
              }
            ]
          },
          {
            "code": "7936",
            "name": "アシックス",
            "tag": "増配・自社株消却",
            "direction": "up",
            "headline": "期末配当予想を6円増の30円（年間50円、前期28円）とし、自社株1,500万株（発行済の約2.1%）の消却も発表。",
            "detail": "消却日は12月30日で、会社は将来の希薄化懸念の払しょくが狙いと説明。夜間PTSは4,249円(17:45)で終値4,158円比+2.2%。当日の売買代金は約133.7億円と、引け後材料の銘柄の中で流動性が最も高い。",
            "sources": [
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/news?code=7936&b=n202612090965"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=7936"
              }
            ]
          },
          {
            "code": "7552",
            "name": "ハピネット",
            "tag": "M&A（子会社化）",
            "direction": "up",
            "headline": "「Sonny Angel」「スミスキー」のドリームズ株70%を取得し子会社化。",
            "detail": "ドリームズの直近期は売上高54.4億円・営業利益18.8億円・純利益27.0億円（単体）。取得価額は非開示で、27年3月期業績への影響は精査中。夜間PTSは6,534円(17:48)で終値6,410円比+1.9%。当日の売買代金は約14.6億円。",
            "sources": [
              {
                "label": "株探 開示",
                "url": "https://kabutan.jp/disclosures/pdf/20261209/140120261209593831/"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=7552"
              }
            ]
          },
          {
            "code": "7806",
            "name": "MTG",
            "tag": "自社株買い枠拡大",
            "direction": "up",
            "headline": "自社株買いの上限を30万株・20億円→60万株・40億円へ倍増（発行済の1.52%）。",
            "detail": "取得期間は2027年1月29日までで据え置き、市場買付け。12/8時点で9.11万株・約5.6億円を取得済み。夜間PTSは5,864円(17:07)で終値5,810円比+0.9%。売買代金は約12.4億円。",
            "sources": [
              {
                "label": "株探 開示",
                "url": "https://kabutan.jp/disclosures/pdf/20261209/140120261209593546/"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=7806"
              }
            ]
          },
          {
            "code": "2371",
            "name": "カカクコム",
            "tag": "TOB条件変更",
            "direction": "watch",
            "headline": "Kamgras 1によるTOB価格が3,701円→3,750円に引き上げ、期間を12月23日まで延長。",
            "detail": "終値3,740円は新TOB価格まで約0.3%で、値幅はほぼ残っていない。KDDIとの不応募契約も変更。持分法適用会社として保有するデジタルガレージ(4819)も関連開示を出している。",
            "sources": [
              {
                "label": "株探 開示",
                "url": "https://kabutan.jp/disclosures/pdf/20261209/140120261209593979/"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=2371"
              }
            ]
          },
          {
            "code": "4387",
            "name": "ZUU",
            "tag": "上方修正",
            "direction": "up",
            "headline": "27年3月期の経常利益予想を4.4億円→5.5億円へ25%上方修正し、最高益予想を上乗せ。",
            "detail": "大型資金調達案件の獲得と販管費削減が理由。COOL社株の譲渡益約6.42億円（特別利益・一過性）も見込む。株探の試算で下期経常は90%増額。ただし当日の売買代金は約100万円と流動性が極めて低い（株探で終値は取得できず）。",
            "sources": [
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/news?code=4387&b=k202612090013"
              }
            ]
          },
          {
            "code": "2751",
            "name": "テンポスHD",
            "tag": "下方修正",
            "direction": "down",
            "headline": "上期営業利益が計画を50%下回り、通期営業利益予想を42.6億円→34.0億円へ20.2%下方修正。",
            "detail": "上期の営業利益は9.25億円（計画18.5億円、前年同期15.0億円）。出店費用・人件費・原材料高とM&A関連費用が重荷。夜間PTSは3,505円(17:03)で終値3,575円比-2.0%。売買代金は約0.4億円と薄い。",
            "sources": [
              {
                "label": "株探 開示",
                "url": "https://kabutan.jp/disclosures/pdf/20261209/140120261209593742/"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=2751"
              }
            ]
          },
          {
            "code": "2217",
            "name": "モロゾフ",
            "tag": "赤字拡大",
            "direction": "down",
            "headline": "2〜10月期(3Q累計)の営業損益が7.75億円の赤字（前年同期は2.02億円の赤字）に拡大。",
            "detail": "売上高は225億円(+1.1%)と増収だが最終赤字5.54億円。通期予想（営業利益5.2億円）は据え置き。夜間PTSは1,350円(17:34)で終値1,391円比-2.9%。",
            "sources": [
              {
                "label": "株探 開示",
                "url": "https://kabutan.jp/disclosures/pdf/20261209/140120261208593398/"
              },
              {
                "label": "株探 PTS",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612091079"
              }
            ]
          },
          {
            "code": "5132",
            "name": "pluszero",
            "tag": "決算・ガイダンス鈍化",
            "direction": "down",
            "headline": "前期営業利益は32.1%増だが、今期予想は7億〜8億円（2.6〜17.2%増）にとどまる。",
            "detail": "26年10月期は売上高18.7億円(+20.8%)・営業利益6.82億円。同日に持株会社体制への移行も発表。夜間PTSは1,362.1円(17:39)で終値1,476円比-7.7%。",
            "sources": [
              {
                "label": "株探 開示",
                "url": "https://kabutan.jp/disclosures/pdf/20261209/140120261209593770/"
              },
              {
                "label": "株探 PTS",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612091079"
              }
            ]
          },
          {
            "code": "9235",
            "name": "売れるネット広告社グループ",
            "tag": "第三者割当・新事業",
            "direction": "watch",
            "headline": "1株275円で250万株の第三者割当と新株予約権350万株分を発行、GPUサーバー販売事業にも参入。",
            "detail": "発行価額275円は終値315円を下回り、筆頭株主も変わる見込み（希薄化）。子会社の社名を「日本GPUサービス」に変え、デジタルダイナミックとの提携も発表。当日は+14.55%（一時S高）、夜間PTSは318円(17:38)でほぼ横ばい。",
            "sources": [
              {
                "label": "株探 開示",
                "url": "https://kabutan.jp/disclosures/pdf/20261209/140120261209593808/"
              },
              {
                "label": "株探",
                "url": "https://kabutan.jp/stock/?code=9235"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "6838",
            "name": "多摩川ホールディングス",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "量子暗号通信(QKD)への取り組みが評価され、サイバー防衛テーマでS高引け（配分なし）。",
            "detail": "終値1,149円(S高、+150円、+15.02%)、売買代金約50.9億円。悪意あるAIや量子計算による暗号解読への警戒から、PQC・QKD関連に資金が向かった。株探『明日の株式相場に向けて』で量子周辺株の主役として取り上げられた。夜間PTSは1,177円(17:48)。信用区分は「信用」（空売り不可）。",
            "sources": [
              {
                "label": "株探 一時S高の記事",
                "url": "https://kabutan.jp/stock/news?code=6838&b=n202612090612"
              },
              {
                "label": "株探 明日の株式相場に向けて",
                "url": "https://kabutan.jp/stock/news?code=6838&b=n202612091078"
              }
            ]
          },
          {
            "code": "2459",
            "name": "アウンコンサルティング",
            "tag": "S高(比例配分)",
            "direction": "up",
            "headline": "レントラックスとの業務提携（AIO=AI最適化サービスの販路拡大）でS高比例配分。",
            "detail": "終値107円(S高、+38.96%)。取引時間中は商いが成立せず、9万5,100株の買い注文を残した。時価総額約8億円の超小型・低位株で、売買代金は約0.1億円。夜間PTSは124.4円(17:49)。",
            "sources": [
              {
                "label": "株探 ストップ高/安一覧",
                "url": "https://kabutan.jp/stock/news?code=2459&b=n202612090863"
              },
              {
                "label": "株探 動意株",
                "url": "https://kabutan.jp/stock/news?code=2459&b=n202612090837"
              }
            ]
          },
          {
            "code": "504A",
            "name": "イノバセル",
            "tag": "S高(比例配分)",
            "direction": "watch",
            "headline": "東証グロースでS高比例配分。株探では当日の個別材料を確認できず。",
            "detail": "終値490円(S高、+19.51%)、出来高4万7,500株で3万8,100株の買い残し。前日の株探レーティング日報（新規格付け）に名前があるが内容は未確認。信用区分は「現物」のみ。夜間PTSは552円(17:49)。",
            "sources": [
              {
                "label": "株探 ストップ高/安一覧",
                "url": "https://kabutan.jp/stock/news?code=504A&b=n202612090863"
              }
            ]
          },
          {
            "code": "4582",
            "name": "シンバイオ製薬",
            "tag": "急騰(一時S高)",
            "direction": "up",
            "headline": "PML対象のブリンシドホビル第2相試験で、DSMBの安全性評価が良好と発表。",
            "detail": "終値105円(+34.62%)、出来高8,454万株・売買代金約80.6億円で値上がり率2位。一時S高水準108円。登録済み12症例の評価が良好で、27年上半期に目標18症例の登録を見込む。夜間PTSは102.8円と小幅安。",
            "sources": [
              {
                "label": "株探 一時S高の記事",
                "url": "https://kabutan.jp/stock/news?code=4582&b=n202612090579"
              }
            ]
          },
          {
            "code": "441A",
            "name": "NE",
            "tag": "一時S高→急落",
            "direction": "watch",
            "headline": "三菱UFJ銀などとのAIエージェント購買の協業材料で一時S高も、引けは12%安と乱高下。",
            "detail": "前日はS高カイ気配張り付き。9日も一時S高まで上げたが終値277円(-12.06%)、売買代金約50.5億円。三菱UFJ銀行・NTTデータ等と『Agentic Commerce』の検証を開始し、27年3月中の実証実験開始を目指す。",
            "sources": [
              {
                "label": "株探（フィスコ）",
                "url": "https://kabutan.jp/stock/news?code=441A&b=n202612090652"
              }
            ]
          },
          {
            "code": "4587",
            "name": "ペプチドリーム",
            "tag": "急落",
            "direction": "down",
            "headline": "提携先ノバルティスが放射性医薬品の開発中止を通知し、2014年以来の安値圏へ。",
            "detail": "終値847円(-18.40%)、売買代金約49.1億円でプライム値下がり率トップ・4日続落。[177Lu]Lu-NNS309の第1相データが次段階への移行基準を満たさなかった。同日、J&Jとの共同研究で臨床マイルストーン達成も発表。夜間PTSは852円。",
            "sources": [
              {
                "label": "株探 急落の記事",
                "url": "https://kabutan.jp/stock/news?code=4587&b=n202612090340"
              }
            ]
          },
          {
            "code": "4395",
            "name": "アクリート",
            "tag": "ストップ安",
            "direction": "down",
            "headline": "サイバーセキュリティ関連として物色された後、S安で引けた（12/9唯一のS安）。",
            "detail": "終値816円(S安、-15.53%)、売買代金約16.9億円。12/7はS高一覧に入っていた。株探では個別の悪材料は確認できず、短期資金の逆回転とみられる。夜間PTSは802円。",
            "sources": [
              {
                "label": "株探 ストップ高/安一覧",
                "url": "https://kabutan.jp/stock/news?code=4395&b=n202612090863"
              }
            ]
          },
          {
            "code": "8035",
            "name": "東京エレクトロン",
            "tag": "急落(大型)",
            "direction": "down",
            "headline": "米SOX指数の3日続落とエヌビディア安を受け、半導体装置株が軒並み安。",
            "detail": "終値8,078円(-8.03%)、売買代金約1,998億円。アドバンテスト(26,760円、-4.55%)と合わせ日経平均を約631円押し下げ。KOKUSAI(-9.77%)、TOWA(-5.34%)も大きく下落。夜間PTSは8,121円と小反発。",
            "sources": [
              {
                "label": "株探 東京株式(大引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202612090971"
              },
              {
                "label": "株探 活況ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              }
            ]
          },
          {
            "code": "7974",
            "name": "任天堂",
            "tag": "急騰(大型)",
            "direction": "up",
            "headline": "政府のコンテンツ成長戦略への関心と、半導体ロング・ゲーム株ショートの巻き戻しでゲーム株高。",
            "detail": "終値8,906円(+6.01%)、売買代金約1,218.5億円。13週線・52週線を上抜け。セガサミー・ネクソン・カプコン・コナミGも高い。プライム値上がり率トップのニデック(1,714円、+8.41%、売買代金約164.5億円)は株探で材料を確認できず。",
            "sources": [
              {
                "label": "株探 ゲーム関連株上昇の記事",
                "url": "https://kabutan.jp/stock/news?code=7974&b=n202612090830"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "6838",
            "name": "多摩川ホールディングス",
            "tag": "X話題",
            "direction": "up",
            "headline": "QKD関連として短期資金が集まり、S高引け・夜間PTSでも話題。",
            "detail": "@kbjyouhou・@kabutie_jp・@rorikabu などが量子暗号のテーマ買いでS高と紹介。@blockchain1610 と @daynohito は物色がPQCからQKDへ移ったとの見方。@atigude1129 はPTS高値1,230円と投稿。テーマ先行の思惑買いが中心で業績の裏付けは未確認、@patokabu のように過熱を警戒する声もある。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索（多摩川）",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E5%A4%9A%E6%91%A9%E5%B7%9D"
              }
            ]
          },
          {
            "code": "5032",
            "name": "ANYCOLOR",
            "tag": "X話題",
            "direction": "up",
            "headline": "引け後の2Q決算（増収増益・上方修正・増配）でPTS大幅高との投稿が多い。",
            "detail": "@kanpo_blog が売上高326.8億円(+24.1%)・営業利益126.9億円(+14.6%)と整理、@gurio4869 は「PTS+12.94%」と投稿。@kabuevangelist も明日の注目銘柄に挙げる。一方 @Yuya9 は来期見通しの弱さを指摘しており、PTSの上げが続くかは分からない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索（エニカラ 決算）",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%A8%E3%83%8B%E3%82%AB%E3%83%A9%20%E6%B1%BA%E7%AE%97"
              }
            ]
          },
          {
            "code": "2459",
            "name": "アウンコンサルティング",
            "tag": "X話題",
            "direction": "watch",
            "headline": "レントラックス提携で寄らずのS高、PTSで一段高との投稿。",
            "detail": "@kbjyouhou・@kzhk2000 がS高引けを伝え、@miraclemasui はPTS高値131円と速報。@neko_okutore によると会社は業績影響を軽微と説明。超低位小型株で思惑中心の投稿が多く、値幅は荒くなりやすい。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%A2%E3%82%A6%E3%83%B3%E3%82%B3%E3%83%B3%E3%82%B5%E3%83%AB%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0"
              }
            ]
          },
          {
            "code": "6182",
            "name": "メタリアル",
            "tag": "X話題",
            "direction": "watch",
            "headline": "英文決算短信の誤訳調査と翻訳AI無料診断の開示で、夜間PTSがS高（高値475円）との速報。",
            "detail": "@stock_pts がPTSのS高を速報。@minnadefire・@LimaLima_2010 はプライム企業の11.3%で英文短信に誤訳があったとする調査開示を紹介。終値395円・売買代金約0.1億円と本市場の流動性は低く、業績寄与も不明。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索（メタリアル）",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%A1%E3%82%BF%E3%83%AA%E3%82%A2%E3%83%AB"
              }
            ]
          },
          {
            "code": "504A",
            "name": "イノバセル",
            "tag": "X話題",
            "direction": "watch",
            "headline": "新規格付けを材料にS高、夜間PTSでも一時S高（570円）も剥がれたとの投稿。",
            "detail": "@zairyoinvest が格付け新規を受けたS高として株探記事を共有し、その後「PTSでS高が剥がれた」と投稿。@stock_pts はPTS高値570円を速報。利益確定売りとの綱引きになる可能性。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索（S高）",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "X話題",
            "direction": "down",
            "headline": "9,377円(-5.68%)で続落。NAND価格下落報道とメモリー市況ピーク論が話題。",
            "detail": "@Hooolders はNAND価格下落の報道とYMTCの新工場計画を下落理由に挙げ、@InDatpro9 はBernsteinのメモリーピーク論を引用。@txnewskabu の「爆上げ」投稿は宣伝色が強く信頼しにくい。売買代金は約1兆1,349億円と全市場トップ級。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索（キオクシア PTS）",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%AD%E3%82%AA%E3%82%AF%E3%82%B7%E3%82%A2%20PTS"
              }
            ]
          },
          {
            "code": "6387",
            "name": "サムコ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "1Q営業利益8.5倍の好決算も寄り天で-5.26%、「出尽くし」と議論に。",
            "detail": "@stockpriceai・@BeforeDawnPF によると寄り6,870円から9:13に高値7,170円、その後6,030円まで下落し6,130円で引け。@siendommag は受注残139億円（過去最高水準）を評価、@cgc69v と @highballtage は通期予想据え置きを指摘。半導体の地合い次第の様子見銘柄。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索（サムコ 決算）",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%B5%E3%83%A0%E3%82%B3%20%E6%B1%BA%E7%AE%97"
              }
            ]
          }
        ]
      }
    ],
    "results": {
      "note": "30分の物差しでは1勝1敗1分、引けでは2勝1敗。決算・還元という事実材料のアシックスとANYCOLORは日中に押しを挟みつつ引けにかけて強く、テーマ思惑の多摩川HDは朝の買いが続かず前日S高の反動が出た。ANYCOLORのように特別気配で寄りが遅れる銘柄は、寄り直後の値動きが荒く30分判定では不利になりやすい。",
      "items": [
        {
          "rank": 1,
          "code": "7936",
          "name": "アシックス",
          "side": "buy",
          "open": "4,245",
          "p30": "4,230",
          "close": "4,344",
          "gap": "+2.1%",
          "oc30": -0.35,
          "verdict30": "flat",
          "oc": 2.33,
          "verdict": "win",
          "note": "想定どおりPTS水準(4,249円)近辺で寄り、9:27に4,216円まで押したが4,200円台は維持。後場に高値4,370円まで上げ、高値圏で引けた。"
        },
        {
          "rank": 2,
          "code": "5032",
          "name": "ANYCOLOR",
          "side": "buy",
          "open": "3,280",
          "p30": "3,170",
          "close": "3,400",
          "gap": "+13.1%",
          "oc30": -3.35,
          "verdict30": "lose",
          "oc": 3.66,
          "verdict": "win",
          "note": "特別気配で寄りは9:16と遅れ、PTS(3,203円)を上回る3,280円で寄った後に3,150円まで押した。寄り後30分では負けだったが、13:35にS高3,400円をつけて引けた。"
        },
        {
          "rank": 3,
          "code": "6838",
          "name": "多摩川ホールディングス",
          "side": "buy",
          "open": "1,125",
          "p30": "1,183",
          "close": "1,061",
          "gap": "-2.1%",
          "oc30": 5.16,
          "verdict30": "win",
          "oc": -5.69,
          "verdict": "lose",
          "note": "前日S高の反動でGDスタート。9:43に1,235円まで買われたが寄り天ならぬ朝天となり、10:51に1,011円まで売られて前日終値1,149円を割って引けた（無効化ライン抵触）。"
        }
      ]
    }
  },
  {
    "date": "2026-08-21",
    "targetDate": "2026-08-24",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8月21日の東京市場で日経平均は前日比200円43銭安(-0.30%)の6万6,016円36銭と3営業日ぶりに反落した。前日の米国市場でNYダウが703ドル安と大幅に下げたことを受けて売りが先行し、10時06分には6万5,260円22銭(下げ幅約950円)まで下押ししたが、売り一巡後は下げ渋って6万6,000円台を回復して引けている。ただし下落分の大半はファーストリテイリング1銘柄で約222円、ソフトバンクグループで約106円と2銘柄で約329円分を押し下げたもので、東証プライムの値上がりは883銘柄(約56%)と過半を占め、TOPIXは4,067.29(+7.56 / +0.19%)と小幅続伸して高値圏を維持した。原油高を映して海運業(+4.92%)・鉱業(+2.18%)・石油石炭製品(+2.09%)が買われる一方、米ウォルマートの急落を嫌気して消費関連が売られ、その他製品・医薬品・精密機器が下落。プライムの売買代金は7兆9,134億円と高水準を保った。グロース250は768.47(-8.51 / -1.10%)と前日の大幅高の反動で反落したが、令和AH・HUMAN MADE・TORICOがストップ高となるなど個別の物色は活発だった。",
      "points": [
        {
          "label": "日経平均",
          "value": "66,016.36円 (-200.43 / -0.30%)",
          "note": "始値65,427.69/高値66,125.88(12:33)/安値65,260.22(10:06)。3営業日ぶり反落だが、ファーストリテ約-222円・ソフトバンクG約-106円の2銘柄で約329円分を押し下げており、内需・素材は総じて堅調だった"
        },
        {
          "label": "TOPIX",
          "value": "4,067.29 (+7.56 / +0.19%)",
          "note": "小幅続伸。始値4,038.04/高値4,071.77(13:54)/安値4,034.78。25日線を維持し高値圏をキープ。日経平均安・TOPIX高と指数間で方向が割れた"
        },
        {
          "label": "グロース250",
          "value": "768.47 (-8.51 / -1.10%)",
          "note": "反落。東証グロース市場指数は983.53(-9.51 / -0.96%)。前日の+4.32%(グロース250は+4.67%)の反動で利益確定売り。値下がり315・値上がり237・変わらず40"
        },
        {
          "label": "売買代金",
          "value": "7兆9,134億円 (東証プライム)",
          "note": "売買高22億859万株。値上がり883銘柄(約56%)・値下がり622銘柄(約39%)・変わらず51銘柄と、値上がり優勢のなかでの指数安"
        },
        {
          "label": "CME日経225先物(朝)",
          "value": "円建て9月限 65,915円 (大阪日中終値66,090円比 -175円)",
          "note": "ドル建ては65,930円で大阪比-160円。日経平均現物の8/21終値66,016.36円に対しては約100円安で、米国株が反発したにもかかわらず先物は小幅安。ややギャップダウン寄りのスタートが見込まれる。※フィスコ配信の一部記事は「大阪日中比330円高」としており出典間で矛盾があるが、株探のシカゴ先物記事と先物週間展望の日足表がいずれも大阪終値66,090円比-175円で一致するためこちらを採用した"
        },
        {
          "label": "NYダウ(前日8/21)",
          "value": "53,277.01ドル (+517.80 / +0.98%)",
          "note": "反発。良好な小売決算(ロス・ストアーズ、BJ)と2022年以来の高水準となった8月総合PMI、イラン大統領による対米戦争終結の呼び掛けで中東リスクが後退したことが買い材料となり、8/20の急落(-703.84ドル)に対する買い戻しが終盤にかけて加速した。S&P500は7,674.37(+33.21 / +0.43%)"
        },
        {
          "label": "ナスダック(前日8/21)",
          "value": "26,180.45 (+113.29 / +0.43%)",
          "note": "VIX指数は15.13(-0.88 / -5.49%)と低下し、25日線・75日線を下回ってリスク回避には向かっていない。ただし個別はまちまちで、アップルはAI戦略転換に伴う人員削減計画で-0.62%、インテルは-2.23%"
        },
        {
          "label": "SOX指数(前日8/21)",
          "value": "11,740.37 (-59.65 / -0.51%)",
          "note": "主要3指数が揃って反発するなかで独歩安。8/26のエヌビディア決算を前にした持ち高調整が重し。前週は8/18が-4.98%、8/19が-2.12%と大きく崩れており、東京市場の半導体株には引き続き逆風となりやすい"
        },
        {
          "label": "日本株ADR(8/21)",
          "value": "東証終値換算で騰落率の中央値+0.06%とほぼ横ばい",
          "note": "トレーダーズ・ウェブ掲載67銘柄で上昇36・下落30・変わらず1(1ドル=158.98円換算)。ホンダ+0.88%・みずほFG+0.76%・野村HD+0.67%と銀行/証券が堅調な一方、東京エレクトロン-0.20%・信越化学-0.32%・ニデック-1.48%と半導体・化学が軟調。米国株高がADRに波及しておらず、寄り付きから強気に傾けにくい形"
        },
        {
          "label": "米10年債利回り(8/21)",
          "value": "4.7334% (+0.0249pt)",
          "note": "NY時間に一時4.7399%まで上昇し、8/19の米財務省による国債買い戻し増額発表前の水準に接近。株高でも金利は高止まりしており、グロース株のバリュエーションには重しが残る"
        },
        {
          "label": "ドル円",
          "value": "1ドル=158円98銭前後 (8/24 7時時点)",
          "note": "8/21のNY終値は158円95銭〜159円01銭(出典により小差)。先週は158円03銭〜159円78銭の広いレンジで、原油高・米長期金利上昇によるドル買いが基調だが、160円が視野に入ると為替介入警戒が強まり上値は重いとの見方。ユーロ円は185円20〜65銭。8/28に7/30〜8/26分の為替介入実績が公表される"
        },
        {
          "label": "WTI原油",
          "value": "10月限 86.81ドル (-0.02 / -0.02%)",
          "note": "時間外を含むレンジは85.81〜87.50ドル。対イラン制裁強化観測で一時87.50ドルまで買われたが時間外で利益確定売りに押された。ホルムズ海峡の封鎖長期化観測が下値を支えており、本日のベッセント米財務長官の会見内容次第で再び急伸するリスクがある"
        },
        {
          "label": "ビットコイン",
          "value": "7万7,700ドル前後 (8/24 7時時点、24時間比+0.8%／約1,234万円)",
          "note": "東証が引けた8/21 15:30時点は約7万5,650ドルで、ドル建て+2.7%・円建て+2.3%分が東京市場に未反映。8/22に7万8,525ドルの週末高値を付けた後、8/23に一時7万5,991ドルまで急落して1時間で約9,448万ドル(9割がロング)の強制清算が発生し、その後7万7,700ドル台へ戻して月曜朝を迎えた。週間では約+23.6%の急騰で、日足RSI80超の過熱とレバレッジ集中による連鎖清算リスクが指摘されている"
        },
        {
          "label": "NY金先物(8/21)",
          "value": "4,661.60ドル (+90.20 / +1.97%)",
          "note": "レンジ4,565.51〜4,690.11ドル。米長期金利が4.7%台へ上昇するなかでも質への逃避買いが優勢だった。※出典は9月限と表記するが前日終値4,571.40ドルは12月限の値であり、限月表記に不整合の可能性がある"
        },
        {
          "label": "7月全国CPI",
          "value": "コア(生鮮除く総合) 前年比+1.8% (市場予想+1.8%)",
          "note": "6月の+1.6%から2カ月連続で伸びが拡大。総合+1.9%、生鮮・エネルギー除く総合+1.9%(予想+1.9%)。予想通りで相場の反応は限定的、ドル円は発表後も159円10銭台で推移した"
        }
      ],
      "outlook": "【8/24 7:00更新】外部環境はまだら模様で、寄り付きはやや売り優勢からのスタートが見込まれる。8/21の米国市場はNYダウ+517.80ドル(+0.98%)、ナスダック+0.43%、S&P500+0.43%と3指数揃って反発したが、中身は金融・景気敏感株が牽引した一方でSOX指数は-0.51%と独歩安で、8/26のエヌビディア決算を前にした半導体の持ち高調整が続いている。CME日経225先物(円建て9月限)は65,915円と大阪日中終値66,090円比175円安、日本株ADRも東証終値換算の中央値+0.06%とほぼ横ばいで、米国株高が日本株にまったく波及していない形。ドル円は158円98銭と方向感に乏しく、米10年債利回りは4.73%と高止まりしている。物色面の色分けは鮮明で、ビットコインが週末に7万8,525ドルまで買われた後も7万7,700ドル台で保ち合い、東証引け時点の約7万5,650ドルから2%強の上昇が未反映のため暗号資産トレジャリー関連には追い風が残る一方、半導体はADR・夜間PTSとも軟調で戻り売り圧力が抜けていない。本日は国内の決算発表予定がゼロで、10年クライメート・トランジション利付国債の入札以外に目立った材料がなく、寄り前8時45分のToSTNeT-3(リンテック<7966>が5,490円で546万4,400株、日本甜菜製糖<2108>が18万株)の結果公表と、日中に予定されるベッセント米財務長官の対イラン追加制裁の記者会見が数少ない動意材料になる。制裁を受けて原油が急伸すればインフレ懸念から先物に下バイアスがかかる点は警戒したい。週内は26日のエヌビディア決算、27日の氷見野日銀副総裁の講演、27〜29日のジャクソンホール会議(28日23時にウォーシュFRB議長の基調講演)、28日の為替介入実績公表と重要イベントが続き、様子見ムードが強まりやすい。予想レンジはフィスコが6万4,500〜6万8,500円、MINKABU PRESS(岡里英幸氏)が6万4,500〜6万8,000円前後としている。",
      "sources": [
        {
          "label": "株探｜東京株式(大引け)＝200円安と反落",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608210989"
        },
        {
          "label": "株探｜日経平均寄与度ランキング(大引け)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608211017"
        },
        {
          "label": "株探｜東証グロース指数は反落／グロース市況",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608211032"
        },
        {
          "label": "株探｜東証業種別ランキング：海運業が上昇率トップ",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608210981"
        },
        {
          "label": "株探｜来週の株式相場に向けて＝「エヌビディア」と「ジャクソンホール」",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608211094"
        },
        {
          "label": "株探｜外為：1ドル158円53銭前後(18時時点)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608211100"
        },
        {
          "label": "総務省統計局｜消費者物価指数 全国 2026年7月分",
          "url": "https://www.stat.go.jp/data/cpi/sokuhou/tsuki/index-z.html"
        },
        {
          "label": "株探｜シカゴ日経平均先物(8/24朝)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608240011"
        },
        {
          "label": "株探｜NY株式・NY市況(8/21終値)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608240013"
        },
        {
          "label": "トレーダーズ・ウェブ｜日本株ADR動向",
          "url": "https://www.traders.co.jp/market_fo/adr"
        },
        {
          "label": "株探｜今週の株式相場・経済スケジュール",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608230049"
        },
        {
          "label": "CoinGecko｜ビットコイン価格(8/24 7時取得)",
          "url": "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,jpy&include_24hr_change=true"
        },
        {
          "label": "時事通信｜ベッセント米財務長官 対イラン制裁を24日公表へ",
          "url": "https://www.jiji.com/jc/article?k=2026082100149&g=int"
        }
      ]
    },
    "themes": [
      "暗号資産・ビットコイン関連(トレジャリー企業)",
      "資源・エネルギー(原油高・イラン情勢)",
      "海運",
      "AI・半導体(エヌビディア決算控え)",
      "フィジカルAI",
      "自社株買い・資本政策(ToSTNeT-3)",
      "証券会社の新規カバレッジ",
      "上場維持基準クリアの低位株",
      "アクティビストの資本政策提案",
      "週末の売り出し(需給悪化)"
    ],
    "prices": {
      "3350": {
        "close": "306",
        "change": "+20.95%",
        "turnover": "276.4億円"
      },
      "456A": {
        "close": "1,662",
        "change": "+22.03%",
        "turnover": "35.8億円"
      },
      "3189": {
        "close": "163",
        "change": "+44.25%",
        "turnover": "5.2億円"
      },
      "4833": {
        "close": "70",
        "change": "+34.62%",
        "turnover": "19.3億円"
      },
      "7138": {
        "close": "193",
        "change": "+34.97%",
        "turnover": "17.6億円"
      },
      "296A": {
        "close": "1,087",
        "change": "+16.01%",
        "turnover": "6.2億円"
      },
      "9552": {
        "close": "1,101",
        "change": "-0.36%",
        "turnover": "8.9億円"
      },
      "2498": {
        "close": "3,310",
        "change": "+1.69%",
        "turnover": "0.7億円"
      },
      "9115": {
        "close": "1,129",
        "change": "+15.32%",
        "turnover": "2.8億円"
      },
      "7719": {
        "close": "467",
        "change": "+7.36%",
        "turnover": "9.1億円"
      },
      "5103": {
        "close": "1",
        "change": "-66.67%",
        "turnover": "0.1億円"
      },
      "4392": {
        "close": "1,132",
        "change": "-12.99%",
        "turnover": "109.7億円"
      },
      "285A": {
        "close": "54,320",
        "change": "+2.59%",
        "turnover": "2.16兆円"
      },
      "5803": {
        "close": "5,280",
        "change": "-1.14%",
        "turnover": "3,301.8億円"
      },
      "9501": {
        "close": "549.3",
        "change": "+4.65%",
        "turnover": "262.2億円"
      },
      "2108": {
        "close": "5,810",
        "change": "+4.12%",
        "turnover": "3.6億円"
      },
      "9692": {
        "close": "2,395",
        "change": "-0.91%",
        "turnover": "1.8億円"
      },
      "6264": {
        "close": "2,045",
        "change": "-1.87%",
        "turnover": "8.3億円"
      },
      "2747": {
        "close": "3,165",
        "change": "+0.48%",
        "turnover": "0.0億円"
      },
      "2371": {
        "close": "3,700",
        "change": "-0.24%",
        "turnover": "10.3億円"
      },
      "4762": {
        "close": "2,047",
        "change": "+1.84%",
        "turnover": "0.0億円"
      },
      "8783": {
        "close": "66",
        "change": "+0.00%",
        "turnover": "0.4億円"
      },
      "7477": {
        "close": "1,630",
        "change": "+1.88%",
        "turnover": "0.0億円"
      },
      "7966": {
        "close": "5,490",
        "change": "-4.19%",
        "turnover": "81.3億円"
      },
      "5713": {
        "close": "10,760",
        "change": "+1.22%",
        "turnover": "385.3億円"
      },
      "593A": {
        "close": "1,057",
        "change": "+2.32%",
        "turnover": "159.7億円"
      },
      "9831": {
        "close": "720.3",
        "change": "+2.10%",
        "turnover": "40.9億円"
      },
      "9322": {
        "close": "2,475",
        "change": "+0.24%",
        "turnover": "0.06億円"
      }
    },
    "plans": {
      "note": "【8/24 7:00更新】朝時点で最も前提が変わったのはキオクシアHD<285A>で、8/21の米国市場は3指数が揃って反発したにもかかわらずSOX指数は-0.51%と独歩安、同社の夜間PTSも53,890円(-0.79%)、東京エレクトロンのADRも-0.20%と半導体だけが米国株高に乗れておらず、買い方向のスコアを54→45に引き下げて順位も5位とした。逆に売り方向のFIG<4392>は夜間PTS 1,114円(-1.59%)とプラン5銘柄で最も下げが大きく夜間も戻らず(47→51)、見送りのHUMAN MADE<456A>も夜間PTS 1,647円(-0.90%)と終値割れでS高の買い残が持ち越されておらず(43→46)、いずれも前提が補強された。メタプラネット<3350>はビットコインが週末高値7万8,525ドルの後も7万7,700ドル台で保ち合い、東証引け時点から2%強の上昇が未反映という追い風がある一方、夜間PTSの最終気配が317.9円(+3.89%、8/22 01:22)と夕方時点の334.4円(+9.28%)からプレミアムが半減しており、想定する寄り付き水準は334円前後から318円前後へ切り下げた(62→60)。リンテック<7966>は開示PDF原本で買付条件を再確認済みで前提に変更なし(58据え置き)。地合い全体ではCME日経225先物が大阪日中終値比175円安、日本株ADRも中央値+0.06%とほぼ横ばいで、米国株高が日本株に波及していない点は買い方向のプラン全般にとって割引材料。本日は国内の決算発表予定がゼロで、8時45分のToSTNeT-3の結果と日中のベッセント米財務長官の対イラン制裁会見が数少ない動意材料になる。\n\n8/24(月)は寄り前に確定イベントが2つある珍しい日で、8時45分の東証ToSTNeT-3でリンテック<7966>が546万4,400株(自己株除く発行済の8.34%)、日本甜菜製糖<2108>が18万株の自己株買付を実施し、いずれも8時45分の取引終了後に結果が公表される。指数面では8/21の日経平均-200円がファーストリテとソフトバンクGの2銘柄で約329円分という偏った下げで、TOPIXは+0.19%と続伸、値上がり銘柄も約56%と過半を占めており、『指数は弱いが中身は堅い』ねじれが続いている。物色の中心は明確に2つで、ビットコインの7万5,000ドル台乗せを受けた暗号資産トレジャリー関連(メタプラネット・TORICO・Defコンが軒並み大幅高)と、WTI87ドル台・イラン情勢を背景にした資源・海運。ただし週内に26日エヌビディア決算・27〜29日ジャクソンホールを控えるため、月曜は様子見で薄商いになりやすく、テーマ株の値幅だけが目立つ相場になりやすい点は割り引いて考えたい。プランは流動性ルール(当日売買代金10億円以上)を満たす銘柄に限定した。強い材料が出たシーイーシー<9692>(上方修正・PTS+5.4%)とマルマエ<6264>(中計大幅増額・PTS+7.6%)は売買代金がそれぞれ1.8億円・8.3億円と薄く、寄りで値がつきにくいためプランには入れず決算セクションでの紹介にとどめている。",
      "items": [
        {
          "rank": 1,
          "code": "3350",
          "name": "メタプラネット",
          "side": "buy",
          "stance": "BTC7万7,700ドル台維持・夜間PTS+3.9%のモメンタム継続を見る",
          "confidence": "中",
          "confidenceScore": 60,
          "basis": "ビットコインが週末に7万8,525ドルまで上昇し朝時点も7万7,700ドル台を維持(東証引け時点の約7万5,650ドルからドル建て+2.7%が未反映) × 8/21は+20.95%・売買代金276.4億円で全市場でも上位 × 夜間PTSの最終気配317.9円(終値306円比+3.89%、8/22 01:22) × 株探の動意株・SNSの3系統で重複",
          "scenario": "米財務省の国債買い戻し増額に加え、トランプ大統領が暗号資産業界幹部をホワイトハウスに招いて『クラリティー法案』の早期可決を要請したと伝わったことでビットコインが急騰し、暗号資産トレジャリー企業への物色が一段と広がった。同社は8/21の売買代金276.4億円・約定回数16,264回と個人の回転が最も効いた銘柄で、高値310円を大引け直前の15:17に付ける引け強の形。【8/24 7:00更新】ビットコインは8/22に週末高値7万8,525ドルを付けた後、8/23に一時7万5,991ドルまで急落したが7万7,700ドル台へ戻して月曜朝を迎えており、崩れでも上抜けでもない高値圏の保ち合い。東証が引けた8/21 15:30時点の約7万5,650ドルからドル建て+2.7%・円建て+2.3%が未反映で、ギャップアップで始まる展開が引き続き基本シナリオ。ただし夜間PTSの最終気配は317.9円(+3.89%、8/22 01:22)で、夕方時点の334.4円(+9.28%)からプレミアムが半減しており、想定する寄り付き水準は318円前後に切り下がった。なおPTS成立時のBTCは約7万7,159ドルで現在の7万7,700ドルとほぼ同水準のため、PTS気配からの上乗せ余地は限定的とみるのが素直。",
          "entry": "寄り付きの成行で追いかけない。PTS水準の318円前後で寄る想定のため、8/21終値306円から見れば既に+4%高い水準からのスタートになる。高く寄った後にいったん売られ、寄り値を割り込まずに下げ止まる形を確認してからが目安。",
          "invalidation": "寄り後に寄り値を明確に割り込み、8/21終値306円を下回った場合は前提が崩れるため撤退。日本時間の日中にビットコインが7万5,000ドルを割り込んだ場合(8/23の直近安値7万5,991ドル割れ)はシナリオごと無効とする。",
          "risk": "8/20+16.06%・8/21+20.95%と2営業日で約40%上昇した後の水準で、寄り天から急落する形になりやすい。ビットコインは日足RSIが80超と過熱しており、レバレッジ集中による連鎖清算リスクがbitbankアナリスト・coinpostから指摘されている(8/23には1時間で約9,448万ドルのロング清算が発生済み)。8/21の東京時間は BTC+3.5%に対し株価+20.95% と実効ベータ約6倍で増幅して反応しており、逆回転時の下落も同じ倍率で効く。ファンダ面では43,000BTC(6/30時点)に対し含み損が約-1,286億円(-19.5%)、mNAVは約0.74倍と1倍割れが続く。土日の新規開示はなし。X上には『月曜に自社株買いがあるかも』といった投稿もあるが、これは会社発表に基づかない個人の推測であり、根拠として扱わないこと。"
        },
        {
          "rank": 2,
          "code": "7966",
          "name": "リンテック",
          "side": "buy",
          "stance": "寄り前8:45のToSTNeT-3で発行済8.34%の自己株買付・需給改善を見る",
          "confidence": "中",
          "confidenceScore": 58,
          "basis": "8/24 8:45のToSTNeT-3で546万4,400株(自己株除く発行済の8.34%)・5,490円での買付委託を開示 × 寄り前に結果が公表される時刻確定イベント × 8/21は売出し警戒で-4.19%と既に売られた後 × 売買代金81.3億円と流動性は十分 × 夜間PTSは5,490円ちょうど(±0.00%)で買付価格に張り付いた形",
          "scenario": "8/20に日本製紙<3863>による1,709万5,500株(自己株除く発行済の約26%)の売出しと同時決議された上限691万株・300億円の自社株買いについて、8/21 16:45に具体的手法が開示された。8/24午前8時45分の東証ToSTNeT-3で8/21終値5,490円により546万4,400株(発行済の8.34%)の買付委託を行い、結果は同時刻の取引終了後に公表される。8/21は売出しによる需給悪化を嫌気して-4.19%と売られた後であり、寄り前に発行済の8%超が実際に吸収されたことが確認できれば、需給の重さが和らいだと受け止められて買い戻しが入る展開が基本シナリオ。【8/24 7:00更新】開示PDFの原本で買付条件を再確認済みで前提に変更はない(5,490円・上限546万4,400株・当該取引時間限りの注文・株式数の変更なし・8:45の取引時間終了後に結果公表)。546万4,400株×5,490円=約300億円は8/20決議の取得枠(上限691万株・300億円)をほぼ使い切る規模。夜間PTSの最終気配は5,490円ちょうど(±0.00%)で、買付価格がアンカーになって張り付いた形。プラン5銘柄で唯一マイナス圏に沈まなかった。下落の元凶である日本製紙<3863>の売り出しは1,709万5,500株(OA上限256万4,300株)で価格決定は9/1〜3のため、『300億円の即時買い』対『1,700万株の売り出し』の需給の綱引きとなり、本日8:45の約定株数が9月の売り出し消化を占う最初のシグナルになる。",
          "entry": "寄り前8時45分のToSTNeT-3の結果公表を必ず確認してから判断する。買付予定数の大半が約定していれば需給改善の裏付けになるが、消化率が低ければ前提が変わる。寄り付きから追いかけず、寄り後に8/21終値5,490円を回復して定着する形を確認してからが目安。",
          "invalidation": "ToSTNeT-3の消化率が低調で、寄り後に8/21安値5,220円を試す動きになった場合は撤退。売出条件の変更や追加開示で需給観測が悪化した場合も同様。",
          "risk": "自己株取得は8.34%だが売出しは約26%と規模が3倍あり、需給の重さが解消したわけではない。売出価格の決定は9月1〜3日で、価格決定日までは上値が抑えられやすい構造が残る。8/21の下落は既にこの自社株買いを織り込んでいた可能性もあり、材料出尽くしとして売られる展開もありうる。前回8/21分のプランでは同銘柄を『売り』で見て外しており、値動きの読みにくい銘柄である点は正直に踏まえたい。"
        },
        {
          "rank": 3,
          "code": "4392",
          "name": "FIG",
          "side": "sell",
          "stance": "フィジカルAI思惑での急騰の反動安・大引け安値引けの弱さを見る",
          "confidence": "中",
          "confidenceScore": 51,
          "basis": "8/21は-12.99%とプライム値下がり率上位 × 安値1,131円を15:16に付ける大引け安値引けの弱い形 × 夜間PTSの最終気配1,114円(終値1,132円比-1.59%)とプラン5銘柄で最も下げが大きい × 売買代金109.7億円・約定回数22,080回で下方向の回転も効く",
          "scenario": "8/18に上期営業5割増益とフィジカルAI分野への展開を材料に一時12%高となった後の反動安で、8/21は-12.99%と大きく下げた。安値1,131円を大引け直前の15:16に付けており、引けにかけて売られる典型的な崩れ方で、買い方の投げが続いている可能性がある。【8/24 7:00更新】夜間PTSの最終気配は1,114円(-1.59%)とプラン5銘柄で最も下げが大きく、夕方時点の1,130円(-0.18%)からさらに水準を切り下げており、夜間も戻りが入っていない。土日から今朝にかけて同社の新規開示・個別ニュースは確認できず、売り方向の前提は崩れていない。8/21の下落に対応する個別ニュースは株探の個別ニュース欄にも見当たらず、8/18の『上期営業5割増益・フィジカルAI分野に展開』を材料にした4連騰後の利益確定売りとみるのが自然。8/21付の個別開示・材料は確認できず(下落理由は不明)、需給主導の下げとみられることから、戻りが限定的なうちは下方向を見る展開が基本シナリオ。売買代金109.7億円と流動性は十分ある。",
          "entry": "寄り付きから売り込まない。ギャップダウンで寄った場合は自律反発が入りやすいため、戻りが8/21終値1,132円に届かず失速することを確認してからが目安。",
          "invalidation": "寄り後に8/21終値1,132円を回復して定着する場合は前提が崩れるため撤退。会社側からフィジカルAI関連の新規開示や受注発表が出た場合も同様。",
          "risk": "下落の理由が特定できておらず、材料不明の下げは自律反発も読みにくい。-13%の翌日は突っ込み警戒の買いが入りやすく、寄り底から切り返す展開になる可能性がある。前回8/21分のプランでも『売り』方向と『見送り』が揃って外れており、地合いが一方向に振れる日には逆行しやすい点に注意。時価総額398億円の中小型で、テーマ再燃時の戻りは速い。 【8/24 7:00更新】直近決算(8/7発表)は上期経常+51%増益と業績自体は良好で、信用倍率も3.15倍と需給は軽く、下値では押し目買いが入りやすい。同じフィジカルAIテーマの東京衡機<7719>が8/21に一時ストップ高となっており、テーマ人気が再燃すると逆行するリスクがある。"
        },
        {
          "rank": 4,
          "code": "456A",
          "name": "HUMAN MADE",
          "side": "avoid",
          "stance": "S高引けだが夜間PTSが終値と同水準・注意喚起措置もあり寄り付きは見送り",
          "confidence": "中",
          "confidenceScore": 46,
          "basis": "SMBC日興証券の新規カバレッジ(投資評価1・目標株価2,500円)でS高引け(+22.03%)・売買代金35.8億円 × ただし夜間PTSの最終気配は1,647円(終値1,662円比-0.90%)と終値割れで、S高の買い残が夜間に持ち越されていない × 取引所の注意喚起措置が実施されるとのX上の指摘",
          "scenario": "SMBC日興証券が8/20付で最上位の投資評価『1』・目標株価2,500円で新規カバレッジを開始し、創業者NIGO氏のブランド価値と国内外の旗艦店出店による売上拡大が評価された。8/21は11:13にストップ高を付けそのまま大引けまで維持し、株探のS高一覧に『配分』『一時』の注記がないことから比例配分ではなく通常の売買で引けている。【8/24 7:00更新】決め手は夜間PTSで、最終気配は1,647円(-0.90%)と終値割れまで水準を切り下げた。S高の比例配分で買えなかった需要が大量に持ち越されていれば夜間にプレミアムが付くはずで、そうなっていないのは需給が思ったほど逼迫していないサイン。翌朝に高く寄ってからの利益確定売りに押される展開が起きやすく、見送りの前提はむしろ補強された。株価1,662円に対しPER46.2倍・PBR12.02倍と既に高評価で、決算発表予定は9/11、当面の業績イベントはない(信用倍率5.44倍)。証券会社のレーティングは既に開示済みの材料で新規性も薄れており、寄り付きから飛び乗る形は見送りが基本シナリオ。",
          "entry": "寄り付きでの新規は見送り。仮に上昇継続を見るなら、高寄り後にいったん売られてから寄り値を回復し、S高値1,662円を出来高を伴って上抜ける形を確認してからで、それ以前は根拠が薄い。",
          "invalidation": "会社側から業績の上方修正や新規出店の具体的な開示など、レーティング以外の一次情報が出た場合は見送りスタンスを見直す余地がある。",
          "risk": "見送り判断が外れる方向のリスクとして、アパレル・ブランド銘柄はテーマ性より個人の人気で動く面があり、翌日も連騰して二日目のS高となる展開はありうる。前回8/21分のプランでもS高翌日の『見送り』(ティアフォー)が寄り比+5.4%の上昇で外れており、S高翌日の押し目買い需要を過小評価しやすい点は自覚しておきたい。逆に飛びついた場合は、注意喚起措置が入るほど過熱した水準からの参加となり、下げに転じたときの値幅も大きくなりやすい。"
        },
        {
          "rank": 5,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "buy",
          "stance": "約定回数1位の回転銘柄だが半導体だけ逆行安・押し目のみ",
          "confidence": "中",
          "confidenceScore": 45,
          "basis": "約定回数168,008回で全市場1位・売買代金2.16兆円 × 8/21は日経平均-200円の逆風下でも+2.59%と逆行高 × ただし朝時点はSOX指数-0.51%・夜間PTS 53,890円(終値比-0.79%)・東京エレクトロンADR-0.20%と、米国株3指数の反発に半導体だけ乗れていない",
          "scenario": "SKハイニックスの株主還元強化とマイクロンのAIメモリー100億ドル投資という前日からの流れを引き継ぎ、日経平均が200円安と反落するなかでも+2.59%と逆行高になった。安値51,910円(09:01)から高値55,470円(13:01)まで日中値幅3,560円と大きく、約定回数168,008回・売買代金2.16兆円は全市場トップでデイトレの主戦場であり続けている。【8/24 7:00更新】朝時点で前提が弱まった。8/21の米国市場は3指数が揃って反発したにもかかわらずSOX指数は-0.51%と独歩安で、同社の夜間PTSも53,890円(-0.79%、8/22 04:53と米国引け後の気配)、東京エレクトロンのADRも-0.20%と、半導体だけが米国株高に乗れていない。週末はSKハイニックスの40兆ウォン規模の自社株買い、サムスン電子の100兆ウォン規模の株主還元観測、SKハイニックスの宮城県工場建設計画とセクターへの追い風報道が並んだが、株価はそれに反応していない。また同社は8/3〜10の6営業日で3,000万株・8,000億円上限の自社株買いを1,613万株強(平均買いコスト49,586円)買い切って終了しており、需給の支えは既に外れている。これらを踏まえ自信度スコアを54から45へ引き下げ、寄り後の押し目を拾えるかを見る前提でのみ考えたい銘柄と位置づける。",
          "entry": "寄り付きから追いかけない。寄り後にいったん押した後、8/21終値54,320円を回復して定着する形が確認できてからが目安。",
          "invalidation": "週末の海外市況でSOX指数が大きく下げた場合はシナリオごと無効。寄り後に8/21安値51,910円を試す動きになった場合も撤退。",
          "risk": "1単元あたりの金額が大きく、日中値幅も3,000円超と大きいため、同じ枚数でも損益のブレが他銘柄より格段に大きい。8/26のエヌビディア決算・27〜29日のジャクソンホールを控え、月曜はイベント前のポジション調整で方向感が出にくい可能性がある。方向の根拠は『回転が効く』という需給面が中心で、個別の新規材料があるわけではない点は割り引く必要がある。 【8/24 7:00更新】市場関係者の見方も慎重で、フィスコは8/26のエヌビディア決算について『前回は市場予想を上回る好決算でも直後の株価は下落し、最近の海外主要半導体株も好決算後は売り先行が常態』と指摘、植木靖男氏は『キオクシア、ソフトバンクGは戻り待ちの売りを消化する段階でまだ買うときではない』としている。決算をまたいで持ち越さない前提で組むのが無難。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "2108",
            "name": "日本甜菜製糖",
            "tag": "分割・自社株買い",
            "direction": "up",
            "headline": "1→3の株式分割と実質増配に加え、8/24朝8時45分のToSTNeT-3で自己株18万株を買い付け・全数消却へ。",
            "detail": "8/21 15時に9月30日を基準日とする1株→3株の株式分割と、27年3月期の期末一括配当予想を90円(分割前換算270円、実質10円=3.8%の増額)へ修正すると発表し、株価は+230円(+4.12%)の5,810円で引けた。さらに16時40分に自己株式取得を決議し、8/21終値5,810円で8/24午前8時45分の東証ToSTNeT-3にて上限18万株(自己株を除く発行済の1.53%)・上限10億4,580万円の買付委託を行い、取得した全数を8月31日に消却する。ただし当日の売買代金は3.6億円と薄く、寄り付きで値がつきにくい点には注意。",
            "sources": [
              {
                "label": "株探(配当修正)",
                "url": "https://kabutan.jp/stock/news?code=2108&b=k202608210003"
              },
              {
                "label": "適時開示PDF(自己株取得・消却)",
                "url": "https://kabutan.jp/disclosures/pdf/20260821/140120260821524611/"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=2108"
              }
            ]
          },
          {
            "code": "9692",
            "name": "シーイーシー",
            "tag": "上方修正",
            "direction": "up",
            "headline": "27年1月期通期を上方修正、経常利益を7.9%増額し4期連続最高益予想をさらに上乗せ。",
            "detail": "8/21 15:30に27年1月期通期連結業績予想を上方修正した。売上高680億→705億円(前期比7.0%増)、営業利益77億5,000万→83億2,000万円(同13.4%増)、経常利益78億→84億2,000万円(前期74.3億円、7.9%増額)、純利益56億→59億円へ。官公庁向け案件が好調で下期計上額が従来想定を上回る見通し。8/21終値は2,395円(-0.91%)だったが夜間PTSは17:39時点で2,525円(+5.4%)と買われている。ただし当日売買代金は1.8億円と薄く、流動性ルールを満たさないためプランには入れていない。",
            "sources": [
              {
                "label": "株探(決算速報)",
                "url": "https://kabutan.jp/stock/news?code=9692&b=k202608210004"
              },
              {
                "label": "株探(材料)",
                "url": "https://kabutan.jp/stock/news?code=9692&b=n202608210958"
              },
              {
                "label": "株探 個別ページ(PTS)",
                "url": "https://kabutan.jp/stock/?code=9692"
              }
            ]
          },
          {
            "code": "6264",
            "name": "マルマエ",
            "tag": "中期計画上方修正",
            "direction": "up",
            "headline": "中期事業計画「Fusion2028」の数値目標を大幅増額、28年8月期の営業利益目標を56億→82億円に。",
            "detail": "8/21 15:35に中期事業計画の改定資料を開示し、最終年度28年8月期の連結売上高目標を250億→320億円、営業利益を56億→82億円、ROICを15%→25%へ引き上げた。半導体関連の市場環境が当初予測を上回って拡大し、子会社KMACの稼働率向上・内製率向上・値上げ効果で利益率改善が見込めるとしている。配当性向35%以上・年間最低配当額30円も明示。8/21終値2,045円(-1.87%)に対しPTSは17:52時点で2,201円(+7.6%)と大きく買われた。当日売買代金8.3億円と流動性ルール(10億円)をわずかに下回るためプランには入れていない。",
            "sources": [
              {
                "label": "適時開示PDF(中期事業計画 改定資料)",
                "url": "https://kabutan.jp/disclosures/pdf/20260821/140120260821524303/"
              },
              {
                "label": "株探 個別ページ(PTS)",
                "url": "https://kabutan.jp/stock/?code=6264"
              }
            ]
          },
          {
            "code": "7966",
            "name": "リンテック",
            "tag": "自社株買い",
            "direction": "up",
            "headline": "8/24朝8時45分のToSTNeT-3で自己株546万4,400株(発行済の8.34%)を5,490円で買い付け。",
            "detail": "8/20に日本製紙<3863>による1,709万5,500株の株式売出しと同時決議した上限691万株・300億円の自社株買いについて、8/21 16:45に具体的手法を開示した。8/21終値5,490円で8/24午前8時45分の東証ToSTNeT-3に上限5,464,400株(自己株を除く発行済の8.34%)の買付委託を行い、同時刻の取引終了後に結果を公表する。取得期間は8/24〜26日。株価は売出しによる需給悪化警戒で8/21は-4.19%の5,490円だったが、PTSは17:24時点で5,530円と小幅高。売出価格は9月1〜3日のいずれかに決定予定で、月曜寄り前のToSTNeT-3の消化率次第で需給観測が振れやすい。",
            "sources": [
              {
                "label": "適時開示PDF(ToSTNeT-3買付)",
                "url": "https://kabutan.jp/disclosures/pdf/20260821/140120260821524367/"
              },
              {
                "label": "株探(話題株ピックアップ夕刊2)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210930"
              },
              {
                "label": "株探 個別ページ(PTS)",
                "url": "https://kabutan.jp/stock/?code=7966"
              }
            ]
          },
          {
            "code": "2498",
            "name": "オリエンタルコンサルタンツホールディングス",
            "tag": "上方修正",
            "direction": "watch",
            "headline": "26年9月期を一転増益・2期連続最高益に上方修正し5円増配も、夜間PTSは逆行安。",
            "detail": "8/21 15:45に26年9月期の連結経常利益を従来予想56億→58億円(前期57.7億円)へ3.6%上方修正し、一転0.4%増益で2期連続の過去最高益予想とした。期末一括配当も125円→130円へ増額。ただし修正後の通期計画から逆算した下期(4-9月)経常は6億7,000万円と前年同期比56.4%減にとどまる計算で、サプライズは限定的とみられる。8/21終値は3,310円(+1.69%)だがPTSは17:52時点で3,127円(-5.5%)と売られており、朝の反応が読みにくい。売買代金0.7億円と極めて薄い。",
            "sources": [
              {
                "label": "株探(決算速報)",
                "url": "https://kabutan.jp/stock/news?code=2498&b=k202608210005"
              },
              {
                "label": "株探(PTSランキング)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608211077"
              },
              {
                "label": "株探 個別ページ(PTS)",
                "url": "https://kabutan.jp/stock/?code=2498"
              }
            ]
          },
          {
            "code": "2371",
            "name": "カカクコム",
            "tag": "TOB合戦",
            "direction": "watch",
            "headline": "ベイン陣営が「対抗Kamgras 1のTOB期限(8/27)を静観する」と表明、買収合戦は最終局面へ。",
            "detail": "8/21 17時にLINEヤフー<4689>とベインキャピタル(BCPE Blitz Cayman)が経過開示を公表した。対抗するKamgras 1のTOB価格は8/13付で1株3,570円に引き上げられ、公開買付期間の末日は8/27。ベイン側の提示は3,520円(KDDIと不応募契約を締結できれば3,640円)でTOB開始見通しは26年9月中旬と変更なし。ベインは価格変更を申し入れず静観を選んだ。8/21終値は3,700円(-0.24%)と提示されている最高価格3,640円を上回る水準で、市場はさらなる価格引き上げを織り込んでいる。売買代金10.3億円。",
            "sources": [
              {
                "label": "適時開示PDF(LINEヤフー 経過開示)",
                "url": "https://kabutan.jp/disclosures/pdf/20260821/140120260821524246/"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=2371"
              }
            ]
          },
          {
            "code": "4762",
            "name": "エックスネット",
            "tag": "株式分割",
            "direction": "up",
            "headline": "9月30日を基準日に1株→2株の株式分割、配当は実質据え置きで優待制度も変更。",
            "detail": "8/21 16時に9月30日を基準日とする1株→2株の株式分割、定款一部変更、配当予想の修正、株主優待制度の変更を発表した。年間配当は従来計画70円→52.5円(分割前換算70円)で実質変わらず。投資単位当たりの金額を引き下げて流動性を高め、投資家層の拡大を図るのが目的としている。8/21終値2,047円(+1.84%)に対しPTSは17:03時点で2,078円(+1.5%)とやや強含み。時価総額169億円の小型株で当日売買代金はごく薄い。",
            "sources": [
              {
                "label": "株探(配当修正)",
                "url": "https://kabutan.jp/stock/news?code=4762&b=k202608210007"
              },
              {
                "label": "株探(材料)",
                "url": "https://kabutan.jp/stock/news?code=4762&b=n202608210976"
              },
              {
                "label": "株探 個別ページ(PTS)",
                "url": "https://kabutan.jp/stock/?code=4762"
              }
            ]
          },
          {
            "code": "8783",
            "name": "abc",
            "tag": "M&A・優待",
            "direction": "up",
            "headline": "Far East Innovatorsを簡易株式交付で子会社化、8月末基準の優待はNFT付与を廃止のうえ継続。",
            "detail": "8/21 16:35にIPマネタイズやインフルエンサー・マーケティングを手掛ける株式会社Far East Innovatorsを株式交付(簡易株式交付)により子会社化すると発表した。新設準備中の合弁会社『Crawford Production Japan』で推進予定のメディア・ライブイベント事業とのシナジー創出が狙い。同時に8月31日を基準日とする株主優待について、暗号資産ディーリング事業からの撤退に伴いミームコインNFTの付与を廃止する一方、株主優待ポイントは前回同様の基準で継続すると開示した。8/21終値66円(変わらず)に対しPTSは17:53時点で71円(+7.6%)。時価総額30.2億円の低位株で値動きは荒く、売買代金0.4億円と極めて薄い。",
            "sources": [
              {
                "label": "適時開示PDF(株式交付による子会社化)",
                "url": "https://kabutan.jp/disclosures/pdf/20260821/140120260821524370/"
              },
              {
                "label": "適時開示PDF(株主優待制度の一部変更)",
                "url": "https://kabutan.jp/disclosures/pdf/20260821/140120260821524362/"
              },
              {
                "label": "株探 個別ページ(PTS)",
                "url": "https://kabutan.jp/stock/?code=8783"
              }
            ]
          },
          {
            "code": "2747",
            "name": "北雄ラッキー",
            "tag": "下方修正",
            "direction": "down",
            "headline": "27年2月期経常を一転41%減益へ下方修正、上期は黒字予想から赤字転落。",
            "detail": "8/21 15時に27年2月期の経常利益(非連結)を従来予想3億2,000万→1億3,000万円(前期2億2,200万円)へ59.4%下方修正し、一転41.4%減益見通しとなった。売上高376億→372億円、営業利益3億6,000万→1億8,000万円、純利益1億9,000万→5,200万円。上期(3-8月)経常も1億4,000万円の黒字→3,700万円の赤字へ。食品値上げによる節約志向の高まりでの買い控えと、7月以降の低温で盛夏商材・衣料品が伸び悩んだことが要因。8/21終値3,165円で株価反応は限定的、PTS気配なし。時価総額40億円と小型で流動性は低い。",
            "sources": [
              {
                "label": "株探(決算速報)",
                "url": "https://kabutan.jp/stock/news?code=2747&b=k202608210001"
              },
              {
                "label": "株探(材料)",
                "url": "https://kabutan.jp/stock/news?code=2747&b=n202608210846"
              }
            ]
          },
          {
            "code": "7477",
            "name": "ムラキ",
            "tag": "業績予想開示",
            "direction": "down",
            "headline": "非開示だった27年3月期上期の経常は26%減益、未定だった中間配当は前年同期並みの15円。",
            "detail": "8/21 16時に非開示としていた27年3月期第2四半期累計(4-9月)の連結業績予想を開示し、経常利益は前年同期比25.8%減の6,900万円になる見通しと発表した。同時に従来未定としていた中間配当を15円(前年同期も15円)実施する方針とし、下期配当は引き続き未定とした。7月28日発表の1Q決算も最終19%減益で減益基調が続く。8/21終値1,630円(+1.88%)、PTS気配なし。同社は株主(イクヨ、Blue Goats Capital)との係争が続いており、需給要因が業績以上に効きやすい点に留意。",
            "sources": [
              {
                "label": "株探(決算速報)",
                "url": "https://kabutan.jp/stock/news?code=7477&b=k202608210006"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=7477"
              }
            ]
          },
          {
            "code": "9831",
            "name": "ヤマダホールディングス",
            "tag": "アクティビスト買い増し",
            "direction": "up",
            "headline": "旧村上系シティインデックスイレブンスが保有比率を6.26%→7.33%に引き上げ(8/21付 変更報告書)",
            "detail": "シティインデックスイレブンスが8/21付で変更報告書(5%ルール報告書)を提出し、共同保有者と合わせた保有比率が6.26%から7.33%に増加した。保有目的は株主価値向上に資する資本政策・ガバナンスに関する助言および提案で、増配・自己株取得、事業/資産の譲渡、MBOを含む非公開化までが提案内容に含まれている。8/21終値は720.3円(+2.10%)で売買代金40.9億円と流動性は十分、夜間PTSは728.4円(+1.12%、23:56)。週末発の材料としては最も分かりやすく反応が出やすい一方、アクティビストの買い増し自体は会社側の具体的な資本政策決定ではない点は割り引いて見る必要がある。",
            "sources": [
              {
                "label": "株探｜前週末の材料まとめ",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608230039"
              },
              {
                "label": "株探｜ヤマダHD 個別ページ",
                "url": "https://kabutan.jp/stock/?code=9831"
              }
            ]
          },
          {
            "code": "9322",
            "name": "川西倉庫",
            "tag": "売り出し",
            "direction": "down",
            "headline": "既存株主による43万5,700株の売り出しを実施、需給悪化を嫌気した売り先行の可能性",
            "detail": "既存株主による43万5,700株の売り出しと、オーバーアロットメントによる上限6万5,300株の売り出しを実施する。売出価格は8月31日から9月2日までの期間に決定される。株探が「本日注視すべき【増資・売り出し】銘柄」として週末唯一取り上げた案件で、8/21のリンテック<7966>と同じ「売り出し発表→需給懸念で売られる」パターン。8/21終値は2,475円(+0.24%)だが売買代金はわずか0.06億円(出来高2,500株)と極端に薄く、夜間PTSは2,415円(-2.42%)。板が薄いため寄りで値がつくのに時間がかかりやすく、プラン化はしていない。",
            "sources": [
              {
                "label": "株探｜本日注視すべき【増資・売り出し】銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608240005"
              },
              {
                "label": "株探｜川西倉庫 個別ページ",
                "url": "https://kabutan.jp/stock/?code=9322"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "456A",
            "name": "HUMAN MADE",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "SMBC日興証券が最上位「1」・目標株価2,500円で新規カバレッジを開始し、ストップ高で引けた。",
            "detail": "終値1,662円(+300円、+22.03%)。11:13にストップ高を付けそのまま大引けまで維持し、株探のS高一覧に『配分』『一時』の注記がないことから比例配分ではなく通常の売買で引けている。出来高221万株・売買代金35.8億円、約定回数5,817回とグロース小型では回転が効いた。カバレッジ理由は創業者NIGO氏のブランド価値と国内外の旗艦店出店による売上拡大期待。ただし夜間PTSは1,662.1円と終値とほぼ同値で、買いは夜間に持ち越されていない。",
            "sources": [
              {
                "label": "株探 材料(新規カバレッジ)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210454"
              },
              {
                "label": "株探 ストップ高/安一覧(8/21引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210900"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=456A"
              }
            ]
          },
          {
            "code": "3350",
            "name": "メタプラネット",
            "tag": "急伸・売買代金上位",
            "direction": "up",
            "headline": "ビットコイン高でトレジャリー企業の代表格として連日大幅高、単独で276億円を商った。",
            "detail": "終値306円(+53円、+20.95%)。出来高9,283万株・売買代金276.4億円、約定回数16,264回と個人の回転が最も効いた小型株。高値310円は大引け直前の15:17で、引けにかけて強含む形。トランプ大統領が暗号資産業界幹部をホワイトハウスに招き『クラリティー法案』の早期可決を要請したと伝わりビットコインが一時7万5,000ドルを突破した流れを引き継いだ。夜間PTSは17:56時点で334.4円(終値比+9.28%)とさらに買われている。",
            "sources": [
              {
                "label": "株探 材料(TORICO・メタプラ連日高)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210706"
              },
              {
                "label": "株探 動意株・21日(大引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210878"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=3350"
              }
            ]
          },
          {
            "code": "3189",
            "name": "ANAPホールディングス",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "東証スタンダードの全上場維持基準に適合したとの発表を引き続き好感し、値上がり率トップ。",
            "detail": "終値163円(+50円、+44.25%)で8/21の値上がり率1位。10:42にストップ高を付けて引けまで維持し、S高一覧に配分・一時の注記はない。出来高343万株・売買代金5.2億円、約定回数2,372回。流通株式比率が19.3%→38.9%に改善して基準適合となったもので、8/20の発表を受けた買いが2日連続で流入している。X上ではビットコイン1,432BTCの保有企業としても言及されている。夜間PTSは17:56時点で182円(終値比+11.66%)。売買代金5.2億円と薄く、寄りで値がつきにくい点に注意。",
            "sources": [
              {
                "label": "株探 材料(8/21 続急伸)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210430"
              },
              {
                "label": "株探 ストップ高/安一覧(8/21引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210900"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=3189"
              }
            ]
          },
          {
            "code": "7138",
            "name": "TORICO",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "ビットコイン急騰を受けた「トレジャリー企業」物色が続き、連日大幅高でストップ高。",
            "detail": "終値193円(+50円、+34.97%)。14:36にストップ高を付けて引けまで維持し、S高一覧に配分・一時の注記はない。出来高1,017万株・売買代金17.6億円、約定回数5,033回。米財務省のバイバック上限引き上げとクラリティー法案への期待でビットコインが一時7万5,000ドルを突破した流れを引き継いだ。夜間PTSは17:56時点で202.9円(終値比+5.13%)。時価総額31.3億円と極めて小さく、売買代金が時価総額の半分を超える回転で値動きは荒い。",
            "sources": [
              {
                "label": "株探 材料(TORICO・メタプラ連日高)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210706"
              },
              {
                "label": "株探 ストップ高/安一覧(8/21引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210900"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=7138"
              }
            ]
          },
          {
            "code": "296A",
            "name": "令和アカウンティング・ホールディングス",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "31年3月期に時価総額2,000億円を目指す中期経営計画を発表し、後場急伸してストップ高。",
            "detail": "終値1,087円(+150円、+16.01%)。11:30の中計発表後に切り返し、13:13にストップ高を付けて引けまで維持(配分・一時の注記なし)、上場来高値を更新した。出来高58.6万株・売買代金6.2億円とやや薄め。中計では東証プライムへの市場変更、子会社IPO、配当性向81〜90%の継続を掲げ、31年3月期に売上高300億円・最終利益100億円(26年3月期は売上57億円・最終14.2億円)を目標としている。夜間PTSは17:51時点で1,126円(終値比+3.59%)。",
            "sources": [
              {
                "label": "株探 材料(中計発表)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210671"
              },
              {
                "label": "株探 動意株・21日(大引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210878"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=296A"
              }
            ]
          },
          {
            "code": "4833",
            "name": "Def consulting",
            "tag": "急騰",
            "direction": "up",
            "headline": "暗号資産トレジャリー企業への物色拡大に連れて急騰、値上がり率3位。",
            "detail": "終値70円(+18円、+34.62%)、高値は12:43の77円。出来高2,865万株・売買代金19.3億円、約定回数3,990回。8/20の株探記事でメタプラネット、リミックスポイント、TORICOとともにトレジャリー関連の物色対象として名指しされており、ビットコイン高が続く限り連想買いが入りやすい低位株。ただし8/14発表の1Qは経常赤字が拡大しており業績の裏付けはない点に留意。",
            "sources": [
              {
                "label": "株探 材料(トレジャリー企業に物色拡大)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608200861"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=4833"
              }
            ]
          },
          {
            "code": "7719",
            "name": "東京衡機",
            "tag": "一時ストップ高",
            "direction": "watch",
            "headline": "フィジカルAI関連の新規事業で技術検証を開始すると発表し、一時ストップ高まで買われた。",
            "detail": "11:18に515円のストップ高を付けたが引けでは剥落し、終値467円(+32円、+7.36%)。株探のS高一覧でも『一時』表記で、翌営業日に持ち越しの買い需要は残っていない点に注意。出来高188.6万株・売買代金9.1億円、約定回数4,109回で日中の値幅は取れた。グループのASTOM(先端力学シミュレーション研究所)と連携し、生産ラインのデジタルツイン化など3テーマを検証、27年度にPoC・初期顧客獲得、28年度に本格事業化を目指す内容。",
            "sources": [
              {
                "label": "株探 材料(フィジカルAI技術検証)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210500"
              },
              {
                "label": "株探 ストップ高/安一覧(8/21引け・一時表記)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210900"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=7719"
              }
            ]
          },
          {
            "code": "9115",
            "name": "明海グループ",
            "tag": "ストップ高",
            "direction": "watch",
            "headline": "個別材料は確認できないが、業種別上昇トップの海運セクターの流れに乗ってストップ高。",
            "detail": "終値1,129円(+150円、+15.32%)。14:07にストップ高を付けて引けまで維持(配分・一時の注記なし)。出来高26.16万株・売買代金2.83億円、約定回数1,259回と極めて薄く値動きは荒い。株探ニュースに8/21付の個別材料はなく上昇理由は不明だが、業種は海運業で、当日の業種別騰落は海運業が+4.92%で上昇トップ、イラン情勢悪化でWTIが約1カ月ぶり高値という地合いだった。8/17にもストップ高を付けており連騰状態。",
            "sources": [
              {
                "label": "株探 ストップ高/安一覧(8/21引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210900"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=9115"
              },
              {
                "label": "株探 来週の株式相場に向けて(イラン情勢・原油)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608211094"
              }
            ]
          },
          {
            "code": "4392",
            "name": "FIG",
            "tag": "急落",
            "direction": "down",
            "headline": "フィジカルAI思惑で急騰した直後の反落。プライム市場では値下がり率上位の下げ。",
            "detail": "終値1,132円(-169円、-12.99%)。安値1,131円が15:16で、大引けにかけて売られる典型的な崩れ方。出来高918万株・売買代金109.7億円、約定回数22,080回と商いは厚く、下方向の回転も効いた。8/18に上期営業5割増益とフィジカルAI分野への展開材料で一時12%高となった後の反動安とみられるが、8/21付の個別開示・材料は株探ニュースで確認できない(理由は不明)。夜間PTSは17:52時点で1,130円(終値比-0.18%)と戻りは入っていない。",
            "sources": [
              {
                "label": "株探 値下がり率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=4392"
              }
            ]
          },
          {
            "code": "5103",
            "name": "昭和ホールディングス",
            "tag": "ストップ安",
            "direction": "down",
            "headline": "本日唯一のストップ安。8月24日まで整理銘柄で、8月25日付で上場廃止となる。",
            "detail": "終値1円(-2円、-66.67%)。11:24にストップ安を付けそのまま引けた(配分・一時の注記なし)。出来高543万株に対し売買代金は11百万円、約定回数297回。東証が7月24日に上場廃止を決定(内部管理体制が適切に整備・運用される見込みがないと判断)し、8月24日まで整理銘柄に指定された後、8月25日付で上場廃止となる。つまり8月24日(月)が最終売買日にあたるため、通常の値動き銘柄として扱わないこと。",
            "sources": [
              {
                "label": "株探 材料(8/25付で上場廃止)",
                "url": "https://kabutan.jp/stock/news?code=5103&b=n202607270489"
              },
              {
                "label": "株探 ストップ高/安一覧(8/21引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210900"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=5103"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "活況(約定回数1位)",
            "direction": "watch",
            "headline": "約定回数16.8万回で全市場トップ、売買代金2.16兆円とデイトレの主戦場。",
            "detail": "終値54,320円(+1,370円、+2.59%)。日経平均が200円安と反落するなかAI・半導体の一角として上昇し、安値51,910円(09:01)から高値55,470円(13:01)まで日中値幅3,560円と大きい。SKハイニックスの株主還元強化とマイクロンのAIメモリー100億ドル投資を受けた前日からの流れが続く形。夜間PTSは17:56時点で54,770円(終値比+0.83%)。8/26のエヌビディア決算と27〜29日のジャクソンホール会議が控え、週明けもボラティリティは高いままとみられる。",
            "sources": [
              {
                "label": "株探 活況(約定回数)ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=285A"
              },
              {
                "label": "株探 来週の株式相場に向けて",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608211094"
              }
            ]
          },
          {
            "code": "5803",
            "name": "フジクラ",
            "tag": "活況(約定回数2位)",
            "direction": "watch",
            "headline": "約定回数16.0万回・売買代金3,301億円で連日の主力回転銘柄。",
            "detail": "終値5,280円(-61円、-1.14%)。安値5,144円(09:04)から高値5,422円(11:26)まで日中値幅278円で、寄り安後に切り返す形。AI・データセンター関連の中核として押し目買いと戻り売りが交錯しており方向感は出ていないが、板は厚くスキャルピングの土俵としては使いやすい。",
            "sources": [
              {
                "label": "株探 活況(約定回数)ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=5803"
              }
            ]
          },
          {
            "code": "9501",
            "name": "東京電力ホールディングス",
            "tag": "活況(約定回数7位)",
            "direction": "watch",
            "headline": "約定回数3.66万回・売買代金262億円、大引けの549.3円が高値の右肩上がり。",
            "detail": "終値549.3円(+24.4円、+4.65%)で低位主力のなかでは値動きが目立った。始値522.0円・安値518.8円(09:02)から一貫して切り上げ、高値=終値=549.3円で引ける強い形。ただし信用倍率47.11倍と買い長で需給には重さがあり、8/21付の個別材料は株探ニュースで確認できない(上昇理由は不明)。",
            "sources": [
              {
                "label": "株探 活況(約定回数)ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=9501"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "3350",
            "name": "メタプラネット",
            "tag": "X話題",
            "direction": "up",
            "headline": "ビットコイン急騰を受けて前場+19%、X上で「月曜に自社株買いがあるかも」との思惑も飛び交う。",
            "detail": "株探の8/21前場値上がり率ランキングで5位(+19.0%)。X上では@Ozworld_wideが『BTCが一時75,000ドルを突破』と関連付け、@i5xQcYEUu7mL6HEは『250→306』と値動きを報告している。@InvestEasyJPは『メタプラの自社株買い、今が最も効く局面である理由【月曜にあるかも？】』と投稿しているが、これは既存の自社株買い枠を踏まえた個人の推測であり会社発表に基づくものではない。月曜の自社株買い実施は完全に思惑・煽りレベルの情報として扱うこと。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「メタプラネット」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%A1%E3%82%BF%E3%83%97%E3%83%A9%E3%83%8D%E3%83%83%E3%83%88"
              },
              {
                "label": "株探 前場のランキング【値上がり率】(8/21)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210520"
              }
            ]
          },
          {
            "code": "456A",
            "name": "HUMAN MADE",
            "tag": "レーティング",
            "direction": "up",
            "headline": "SMBC日興証券の新規カバレッジを材料にストップ高、一方で取引所の注意喚起措置も。",
            "detail": "SMBC日興証券が8/20付で新規に投資評価『1』・目標株価2,500円でカバレッジを開始し、創業者NIGO氏のブランド価値と新規旗艦店の販売寄与が評価された。8/21は+22.0%でストップ高となり、X上では@twiongiruが『新規1 2500円継続』、@kakure_yarouが『レーティング改善』と言及。ただし@yutai_samuraiは取引所の注意喚起措置が実施されると投稿しており、過熱感には注意が必要。X上の値幅期待の投稿は煽りを含む可能性がある。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「456A」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=456A"
              },
              {
                "label": "株探 話題株ピックアップ【昼刊】(8/21)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210541"
              }
            ]
          },
          {
            "code": "3189",
            "name": "ANAPホールディングス",
            "tag": "S高",
            "direction": "up",
            "headline": "前場+44.2%で値上がり率トップ、ビットコイン保有企業として「トレジャリー物色」の中心に。",
            "detail": "株探の8/21前場値上がり率ランキング1位(+44.2%)、大引けでもストップ高。@kkkno311は『20日、19日付で東京証券取引所から「上場維持基準への適合状況について」を受け取り』と開示を引用しており、これを好材料視した買いとの見方。@shinji_0511は『上場企業ビットコイン保有量ランキング 4位 ANAP HD(3189) 1,432 BTC』と投稿している。ただし@frfrfr12890の『アナップが化けそう』といった投稿は個人の期待・思惑であり、裏付けのない煽りの可能性がある。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ANAP」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=ANAP"
              },
              {
                "label": "株探 前場のランキング【値上がり率】(8/21)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210520"
              }
            ]
          },
          {
            "code": "7138",
            "name": "TORICO",
            "tag": "S高",
            "direction": "up",
            "headline": "暗号資産の運用戦略が思惑を呼び+34.96%でストップ高、デイトレーダーの実況も多数。",
            "detail": "@kabu_328の集計で『26/08/21(金) S高 7138 TORICO +34.96%』。@takataka777012は『仮想通貨関連。米大統領と業界幹部の会合経てビットコインの上昇が続く』、@kkkno311は『TORICO<7138>やメタプラネット<3350>＝仮想通貨の運用戦略を打ち立てている関連株が連日で大幅高』と説明している。@shigeto_nikaidoは『後場も引き続きTORICOを狙っていきました。前場の高値を上抜いてストップ高』と実況。連日の急騰で、材料は相場全体の暗号資産テーマに依存した思惑主導である点に留意。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「7138 TORICO」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=7138%20TORICO"
              },
              {
                "label": "Yahoo!リアルタイム検索「S高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              }
            ]
          },
          {
            "code": "4833",
            "name": "Def consulting",
            "tag": "X話題",
            "direction": "up",
            "headline": "デジタルアセット・トレジャリー銘柄として急騰、前場+26.9%で値上がり率2位。",
            "detail": "株探の8/21前場値上がり率ランキング2位(+26.9%)。X上では@mendokusai_devが『ビットコインが7万2千ドル台に乗った日でもあって、財務にBTCを積む会社が横並びで買われてます。メタプラネット3350が+20.6%、Defコン4833が+36.5%』と投稿。@nocub_noturnipも『本日の陽線の大きい銘柄』に挙げている。会社側の新規発表は確認できず、あくまで暗号資産相場に連動した思惑買いの域を出ない。低位株で値動きが荒く、X上の言及も煽りが混じる可能性が高い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「4833 Defコン」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=4833%20Def%E3%82%B3%E3%83%B3"
              },
              {
                "label": "株探 前場のランキング【値上がり率】(8/21)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608210520"
              }
            ]
          },
          {
            "code": "296A",
            "name": "令和アカウンティング・ホールディングス",
            "tag": "IR",
            "direction": "up",
            "headline": "中期経営計画の発表を材料にストップ高(+16%)、時価総額目標が話題に。",
            "detail": "@sak_07_が『令和AH 中計でS高 +16%』として『2028年度 時価総額1,000億円、2030年度 時価総額2,000億円を目指します』という計画内容を引用している。@kzhk2000も『令和AH(296A) 1,087円 +150円(+16.0％) S高』と値動きを報告。計画は会社発表ベースだが、達成可能性を織り込んだ株価反応であり、X上の強気コメントは思惑を多分に含む。売買代金6.2億円と薄く、翌営業日の寄り付きの需給には注意。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「S高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              }
            ]
          },
          {
            "code": "9552",
            "name": "クオンツ総研ホールディングス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "複数のデイトレ系アカウントが「明日の注目銘柄」リストに揃って掲載。",
            "detail": "@torochan0807、@xjr400rrrrrrr、@sws_binyurin、@Stand_dr39、@purin_riderなど複数アカウントが同一フォーマットの注目銘柄リストに『9552 クオンツ総研』を並べて投稿している。同一文面の連投でありコピー拡散型の投稿と見られるため信頼度は低く、明確な新規材料は確認できていない。8/21の株価は1,101円(-0.36%)と大きな動きはなかった。純粋にX上の思惑・話題性としてのみ扱うべき。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「9552」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=9552"
              },
              {
                "label": "Yahoo!リアルタイム検索「明日の注目銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "2498",
            "name": "オリエンタルコンサルタンツホールディングス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "「月曜の注目銘柄」枠でX上に名指しされた1銘柄。上方修正も夜間PTSは逆行安。",
            "detail": "@kabuevangelistが引け後に『月曜の注目銘柄は、[2498]オリエンタルコンサルタンツHD、[9692]シーイーシー、[3079]ディーブイエックスです』と投稿している。同アカウントは毎週同じフォーマットで週明けの注目銘柄を挙げる定型投稿で、選定根拠は明示されておらず実績の裏付けは確認できない。なお同社は8/21引け後に26年9月期の上方修正・増配を発表しているが、夜間PTSは3,127円(-5.5%)と逆行安。思惑レベルの情報として扱うこと。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「月曜 注目銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%9C%88%E6%9B%9C%20%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "date": "2026-08-20",
    "targetDate": "2026-08-21",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8月20日の東京市場は3日ぶりの大幅反発。日経平均は前日比890円37銭高(+1.36%)の6万6,216円79銭で引け、始値6万5,732円79銭・高値6万6,325円32銭・安値6万5,652円25銭と寄り付き直後に高値を付けたあとは高値圏でもみ合った(前日19日は-2,134円31銭/-3.16%の急落)。前日18〜19日の米長期金利低下と米国株小反発を受け、売られすぎ銘柄への買い戻しが一斉に入り、東証プライムの値上がりは1,300銘柄超で全体の84.8%、値下がりは13.1%。プライムの売買高は22億5,115万株、売買代金は8兆6,034億円。指数寄与度はソフトバンクG+128.72円、ファーストリテ+107.81円、アドバンテスト+82.06円、キオクシアHD+70.40円が押し上げた一方、東エレク-64.36円、イビデン-37.88円が押し下げ、前日のSOX指数-2.12%を映して半導体製造装置系は逆行安となった。グロース250は+4.67%と高値引けで、指数の戻りは新興・中小型株の方が鋭かった。",
      "points": [
        {
          "label": "日経平均",
          "value": "66,216.79円 (+890.37 / +1.36%)",
          "note": "3日ぶり大幅反発。始値65,732.79/高値66,325.32/安値65,652.25。寄与度はソフトバンクG+128.72円、ファーストリテ+107.81円、アドバンテスト+82.06円、キオクシアHD+70.40円。押し下げは東エレク-64.36円、イビデン-37.88円"
        },
        {
          "label": "TOPIX",
          "value": "4,059.73 (+47.42 / +1.18%)",
          "note": "始値4,033.85/高値4,060.55/安値4,031.56。33業種中29業種が上昇し、輸送用機器・電気ガス・医薬品・不動産が上位。下落は鉄鋼・銀行・保険・倉庫運輸の4業種"
        },
        {
          "label": "グロース250",
          "value": "776.98 (+34.70 / +4.67%)",
          "note": "始値752.83/高値776.98/安値751.56。高値引けで主要3指数中で最も強い。前日は-2.10%"
        },
        {
          "label": "売買代金",
          "value": "8兆6,034億円 (東証プライム)",
          "note": "売買高22億5,115万株。値上がり84.8%(1,300銘柄超)・値下がり13.1%と全面高商状"
        },
        {
          "label": "NYダウ(前日8/20・確定)",
          "value": "52,759.21ドル (-703.84 / -1.32%)",
          "note": "大幅反落。米長期金利が一転再上昇(10年債4.706%、+0.064)し、対イラン緊張でWTIが+2.46%の86.47ドルへ上昇してインフレ・金利懸念が再燃。ウォルマートが既存店売上高・3Q見通し未達で-9.15%と急落し1銘柄で指数を大きく押し下げた"
        },
        {
          "label": "ナスダック(前日8/20・確定)",
          "value": "26,067.17 (-263.92 / -1.00%)",
          "note": "S&P500は7,641.16(-66.82 / -0.87%)。VIXは16.00(+7.39%)へ上昇。金融株も金利上昇下で軟調(モルガン・スタンレー-3.16%、BofA-2.07%)"
        },
        {
          "label": "SOX指数(前日8/20・確定)",
          "value": "11,800.02 (+61.79 / +0.52%)",
          "note": "指数全面安の中で半導体は逆行高となり3日ぶり反発。マイクロンがメモリー・AIリサーチへ100億ドル投資を発表し+3.97%と急伸。ただしADRでは東エレク-3.23%・アドバンテスト-5.73%と装置株が売られ、キオクシアHD+1.55%・SBG+1.15%は逆行高と、メモリーと装置で明暗が分かれている"
        },
        {
          "label": "ドル円",
          "value": "159.06円 (+0.55 / 8/20東京比)",
          "note": "8/21 06:51時点。NY市場では158.47円→159.18円まで円安が進み159.09円で引け。米新規失業保険申請件数が予想を下回り、フィラデルフィア連銀製造業景況指数・7月景気先行指数が予想を上回ったことで金利上昇＝ドル買い。輸出株の下支え材料だが、本日8:30の全国CPIが上振れれば巻き戻しリスク"
        },
        {
          "label": "CME日経225先物",
          "value": "65,505円 (大阪日中終値66,360円比 -855円)",
          "note": "大阪先物9月限の夜間取引終値は65,510円(-850円)でCMEとほぼ同水準。日経平均現物終値66,216.79円に対しては-706.79円で、寄り付きから700円規模の下落を織り込むスタート。20日22時時点では65,330円(-1,030円)まで下げる場面もあった。TOPIX先物4,042(現物比-17.73pt)、グロース指数先物のみ+3と底堅い"
        },
        {
          "label": "米10年債利回り",
          "value": "4.706% (+0.064)",
          "note": "8/19に財務省の国債バイバック上限増額観測で低下した金利が8/20は一転して再上昇。2年債4.183%(+0.021)、30年債5.230%(+0.039)。金利低下を根拠にしていた貴金属・グロース買いの前提が一部崩れている"
        },
        {
          "label": "NY原油(WTI)",
          "value": "86.47ドル (+2.08 / +2.46%)",
          "note": "トランプ大統領が対イラン「史上最も壊滅的な経済作戦」に言及し中東リスクが再燃、一時87.69ドルまで上昇。防衛・資源・海運にはプラス、原油コスト増を嫌う内需・運輸・電力にはマイナス"
        },
        {
          "label": "ビットコイン",
          "value": "約72,500ドル (+4.4% / 24時間)",
          "note": "7万ドルを維持したうえで7万2,000ドル台へ一段高。米国でもストラテジー(MSTR)・コインベース(COIN)が「クラリティー法」可決期待で買われ、ビットディア+8.31%。メタプラネット<3350>の夜間PTS+8.70%と整合"
        },
        {
          "label": "金先物(COMEX 12月限)",
          "value": "4,571.40ドル (+26.10 / +0.57%)",
          "note": "8/19の急騰(+124.7ドル)に対し8/20は小幅続伸にとどまる。米長期金利の再上昇で上げ足は鈍ったが、中東緊張による安全資産需要が下支え"
        }
      ],
      "outlook": "CME日経225先物は65,505円と大阪日中終値66,360円比855円安、日経平均現物終値66,216.79円に対しては約707円安で、8/20の+890円高をほぼ吐き出す形のギャップダウンスタートが見込まれる。8/20の米国市場はNYダウ-703.84ドル(-1.32%)と大幅反落し、主因は①米長期金利の一転再上昇(10年債4.706%、+0.064)②対イラン緊張でWTIが86.47ドル(+2.46%)へ上昇しインフレ懸念が再燃③ウォルマートの既存店売上高・3Q見通し未達による-9.15%の急落、の3点。ただし中身は一様ではなく、SOX指数は+0.52%と逆行高で、マイクロンのメモリー・AIリサーチへの100億ドル投資発表を受けメモリー系には追い風が吹いている。ADRでも東エレク-3.23%・アドバンテスト-5.73%と装置株が売られる一方、キオクシアHD+1.55%・ソフトバンクG+1.15%は逆行高と二極化した。最大の関門は寄り前8時30分の7月全国CPIで、先行する7月東京都区部(生鮮除く)が+1.9%だったことから全国コアも+1.9%程度への加速が見込まれている(6月実績は+1.6%、なお厳密な社数コンセンサスは確認できず)。上振れすれば日銀の追加利上げ観測を通じて銀行株高・グロース株安の色分けと円高圧力が加わり下げ幅が拡大するリスクがある。為替は159.06円まで円安が進んでおり輸出株の下支え材料。本日の決算発表はエクセレント・東京インフラのみで閑散、海外は夕方以降に欧米の8月PMI速報値が控える。金曜日で週末前のポジション調整が出やすく、ジャクソンホール会議(来週8/27〜29)も控えるため、寄り安後の戻りを追いかけにくい地合い。",
      "sources": [
        {
          "label": "株探 日経平均 時系列(8/20 四本値・前日比)",
          "url": "https://kabutan.jp/stock/kabuka?code=0000"
        },
        {
          "label": "株探 TOPIX 時系列",
          "url": "https://kabutan.jp/stock/kabuka?code=0010"
        },
        {
          "label": "株探 グロース250 時系列",
          "url": "https://kabutan.jp/stock/kabuka?code=0012"
        },
        {
          "label": "株探 米ドル円 時系列",
          "url": "https://kabutan.jp/stock/kabuka?code=0950"
        },
        {
          "label": "株探 米国株トップ(ナスダック・SOX 19日終値)",
          "url": "https://us.kabutan.jp/"
        },
        {
          "label": "財経新聞 日経平均は反発、前日の下落に対する買戻し優勢",
          "url": "https://www.zaikei.co.jp/article/20260820/866696.html"
        },
        {
          "label": "財経新聞 国内外の注目経済指標(8/17-21)",
          "url": "https://www.zaikei.co.jp/article/20260815/865909.html"
        },
        {
          "label": "株探 話題株ピックアップ【夕刊】(8/20)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608200945"
        },
        {
          "label": "株探 NYダウ大幅反落(8/20米国市場)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608210056"
        },
        {
          "label": "株探 日経225先物 夜間取引終値(8/21 6:00)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608210061"
        },
        {
          "label": "株探 NY外為・NY原油(8/20)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608210068"
        },
        {
          "label": "日経 SOX指数",
          "url": "https://www.nikkei.com/marketdata/quote/SOX/"
        },
        {
          "label": "株探 本日の経済スケジュール(8/21)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608210064"
        }
      ]
    },
    "themes": [
      "非鉄・貴金属(住友鉱+10.76%、東邦鉛+9.38%)",
      "電力・データセンター関連(関西電+8.37%)",
      "AI半導体(前日SOX-2.12%で逆行安)",
      "SaaS・AIソフト/グロース株の買い戻し",
      "出遅れシクリカルバリュー",
      "自動運転(ティアフォー)",
      "暗号資産関連(メタプラネット)",
      "内需ディフェンシブ(医薬品、電気・ガス)",
      "人工知能（AI）・フィジカルAI",
      "仮想通貨／ビットコイン・トレジャリー企業",
      "自動運転・SDV",
      "金・銀など貴金属関連（米長期金利低下）",
      "半導体メモリ（株主還元強化）",
      "サイバーセキュリティ",
      "電力（企業向け料金値上げ）"
    ],
    "prices": {
      "219A": {
        "close": "2,274",
        "change": "+13.13%",
        "turnover": "19.2億円"
      },
      "264A": {
        "close": "349",
        "change": "+14.43%",
        "turnover": "8.3億円"
      },
      "278A": {
        "close": "14,060",
        "change": "+6.68%",
        "turnover": "185.8億円"
      },
      "285A": {
        "close": "52,950",
        "change": "+6.01%",
        "turnover": "2.34兆円"
      },
      "3350": {
        "close": "253",
        "change": "+16.06%",
        "turnover": "140.4億円"
      },
      "3863": {
        "close": "1,364",
        "change": "+0.81%",
        "turnover": "6.9億円"
      },
      "3905": {
        "close": "1,725",
        "change": "+4.10%",
        "turnover": "88.2億円"
      },
      "3907": {
        "close": "1,822",
        "change": "+15.54%",
        "turnover": "34.2億円"
      },
      "3967": {
        "close": "601",
        "change": "-0.17%",
        "turnover": "0.1億円"
      },
      "4259": {
        "close": "800",
        "change": "+3.36%",
        "turnover": "7.8億円"
      },
      "456A": {
        "close": "1,362",
        "change": "+0.29%",
        "turnover": "6.1億円"
      },
      "4951": {
        "close": "1,524",
        "change": "-0.07%",
        "turnover": "0.4億円"
      },
      "5240": {
        "close": "244",
        "change": "+25.77%",
        "turnover": "9.1億円"
      },
      "5713": {
        "close": "10,630",
        "change": "+10.76%",
        "turnover": "498.1億円"
      },
      "593A": {
        "close": "1,033",
        "change": "+16.99%",
        "turnover": "95.3億円"
      },
      "6503": {
        "close": "5,655",
        "change": "+0.25%",
        "turnover": "300.3億円"
      },
      "6543": {
        "close": "1,220",
        "change": "+0.83%",
        "turnover": "0.0億円"
      },
      "7138": {
        "close": "143",
        "change": "+15.32%",
        "turnover": "6.9億円"
      },
      "7603": {
        "close": "47",
        "change": "0.00%",
        "turnover": "0.4億円"
      },
      "7794": {
        "close": "948",
        "change": "+1.50%",
        "turnover": "5.3億円"
      },
      "7966": {
        "close": "5,730",
        "change": "+1.06%",
        "turnover": "13.2億円"
      },
      "8995": {
        "close": "1,701",
        "change": "-11.17%",
        "turnover": "19.3億円"
      },
      "9552": {
        "close": "1,105",
        "change": "+15.71%",
        "turnover": "9.7億円"
      }
    },
    "plans": {
      "note": "8/21(金)は寄り前8:30の7月全国CPIが最初の関門で、東京都区部(生鮮除く+1.9%)から加速して+2.0%に接近すれば日銀の追加利上げ観測が意識され、銀行株高・グロース株安の色分けが出やすい。8/20の日経平均+890円(+1.36%)は前日-2,134円の反動という性格が濃く、グロース250が+4.67%と最も戻った通り資金は中小型・テーマ株に回っている一方、前日SOX-2.12%を映して東エレク・イビデンなど半導体製造装置は逆行安と、指数の戻りと中身のちぐはぐさが残っている。したがって『指数の戻りに乗る』よりも、夜間PTSで買いが継続している個別を選ぶ方が根拠を作りやすい局面と考えている。プランは金・ビットコイン・大型需給イベントと、値動きの理由がはっきりした銘柄に絞った。なお本日の材料としては日本製紙<3863>のリンテック株全売却(夜間PTS+12.9%)が最も強いが、当日売買代金が6.9億円と薄く寄り付きで値がつきにくいためプランには入れず、決算セクションでの注意喚起にとどめている。金曜日で週末前のポジション調整が出やすい点、ジャクソンホール会議(来週8/27〜29)を控える点も上値追いを慎重にさせる要因。　【朝7:00更新】8/20の米国市場が大幅反落し(NYダウ-703.84ドル/-1.32%)、CME日経225先物は65,505円と大阪日中終値比855円安・日経平均現物比約707円安で、前日の+890円高をほぼ帳消しにするギャップダウンで始まる見込みとなった。ただし下げの中身は米長期金利の再上昇・原油高(WTI 86.47ドル、+2.46%)・ウォルマート急落によるもので、SOX指数は+0.52%と逆行高、マイクロンの100億ドルAI投資でメモリー系にはむしろ追い風という「ねじれ」が残っている。この変化を受けてプランの順位を入れ替えた。金利低下を唯一の根拠にしていた住友金属鉱山<5713>は前提が崩れたため58→44に引き下げて最下位とし、代わりに夜間PTSでシナリオ方向が裏付けられたメタプラネット<3350>(60→68)、リンテック<7966>(54→60)、ティアフォー<593A>(52→58)、そして無効化条件が回避されたキオクシア<285A>(46→54)を相対的に上げている。最大の変数は寄り前8:30の7月全国CPIで、上振れれば日銀の追加利上げ観測から円高・グロース安の圧力が加わり全プランの前提が下方向に振れる点に注意。指数がギャップダウンする日は寄り付き直後の値動きが荒れやすく、寄り成りでの参加は総じて分が悪い局面と考えている。",
      "items": [
        {
          "rank": 1,
          "code": "3350",
          "name": "メタプラネット",
          "side": "buy",
          "stance": "BTC7万ドル回復・夜間PTS続伸のモメンタム継続を見る",
          "confidence": "中",
          "confidenceScore": 68,
          "basis": "BTC約7万ドル回復で+16.06% × 夜間PTS 266円(終値比+5.1%、17:54)で唯一買いが継続 × 売買代金140.4億円 × X言及量が本日最大級の3系統重複",
          "scenario": "米財務省の国債バイバック上限増額を受けた米長期金利低下でビットコインが6万ドル台半ばから約7万ドルへ上昇し約2カ月半ぶり高値を回復、仮想通貨トレジャリー企業への物色が広がって8/20は+16.06%となった。同社CEOが8/18に発表したSuper League Enterprise(Nasdaq:SLE)の支配持分取得・社名変更予定という一次情報もあり、テーマと個別材料が重なっている。夜間PTSは17:54時点で266円と終値253円比+5.1%で、今回プラン候補の中で唯一夜間に買いが継続しており、翌朝もギャップアップで始まる可能性がある展開が基本シナリオ。売買代金140億円と板は厚く、寄りで値がつきにくい銘柄ではない。　【朝7:00更新】夜間にビットコインは7万ドルを維持したうえで約7万2,500ドル(24時間+4.4%)へ一段高となり、無効化条件だった「7万ドル割れ」は起きていない。米国でもストラテジー(MSTR)・コインベース(COIN)が暗号資産に友好的な「クラリティー法」可決期待で買われ、ビットディアは+8.31%とテーマ全体に資金が向かった。夜間PTSは8/21 01:51時点で275円と8/20終値253円比+8.70%まで買い上がられており、17:54時点の266円(+5.1%)からさらに強含んでいる。前提はむしろ強化された。",
          "entry": "寄り付きの成行で追いかけない。ギャップアップで寄った後、寄り値を割り込まずに推移することを確認してからが目安。PTS水準の266円前後で寄るなら、その水準を維持できるかが最初の判断材料となる。　【朝7:00更新】PTS水準の275円前後で寄る想定に切り替わるため、想定より高い寄り値になる点を織り込むこと。",
          "invalidation": "寄り後に寄り値を明確に割り込み、8/20終値253円を下回った場合は前提が崩れるため撤退。日本時間21日朝までにビットコインが7万ドルを大きく割り込んだ場合はシナリオごと無効とする。",
          "risk": "株価がBTC価格に連動するため、日中でも海外の仮想通貨市況次第で急変しうる。8/20に既に+16%上昇した後の水準であり、寄り天から急落する形になりやすい。低位株で値幅の刻みが粗く、1ティックの変動率が大きい点にも注意。SLE買収は発表済み材料で、新規性は薄れている。　【朝7:00更新】ただしCME日経先物が大阪比-855円と地合いは明確なリスクオフで、指数の下げに引っ張られて寄り後に売られる可能性がある。PTSの275円は既に終値比+8.7%の水準で、ここから寄りで飛び乗ると高値掴みになりやすい。"
        },
        {
          "rank": 2,
          "code": "7966",
          "name": "リンテック",
          "side": "sell",
          "stance": "発行済26%の大型売出しによる需給悪化を戻り売りで見る",
          "confidence": "中",
          "confidenceScore": 60,
          "basis": "日本製紙による17,095,500株(自己株除く発行済の約26%)の大型売出し開示 × 売出価格が9/1〜9/3終値の0.90〜1.00倍で決まるディスカウント構造 × 売買代金13.2億円で流動性の下限は満たす",
          "scenario": "8/20 16:00に日本製紙が保有するリンテック株17,095,500株の売出しを開示した。これは自己株式を除く発行済株式総数約6,550万株の約26%に相当する大型の需給イベントで、売出価格は2026年9月1日〜3日のいずれかの日の東証終値に0.90〜1.00を乗じた価格を仮条件として決定される。価格決定日までは株価が上がるほど売出人の受取額が増える一方、需給の重さとディスカウント観測から上値が抑えられやすい構造で、大型売出し発表直後の初動としては売り優勢を警戒するのが基本シナリオ。ただし同日に取得総数6,910,000株(発行済の10.55%)・総額300億円を上限とする自己株式取得を決議し、8/24〜8/26にToSTNeT-3で実施予定としている点は明確な下支え材料で、方向感は一方向ではない。　【朝7:00更新】夜間PTSは8/20 22:32時点で5,531円と終値5,730円比-3.47%で、市場は300億円の自社株買いよりも発行済26%相当の大型売出しによる需給悪化を重く見た形。売り優勢という基本シナリオの方向は夜間の値付けで裏付けられた。加えてCME先物が大阪比-855円と地合い自体がリスクオフで、売り方向には追い風。",
          "entry": "寄り付きから売り込まない。ギャップダウンで寄った場合はいったん買い戻しが入りやすいため、戻りが8/20終値5,730円の水準に届かず失速することを確認してからが目安。",
          "invalidation": "300億円の自社株買いが強く意識されて寄り値を上回って推移し、8/20終値5,730円を回復して定着する場合は前提が崩れるため撤退。会社側から売出しの条件変更や追加の株主還元策が出た場合も同様。",
          "risk": "自己株式取得300億円が売出しの需給悪化を相殺する規模であり、市場が『売出し＝悪材料』ではなく『自社株買い＋流動性・株主層拡大＝好材料』と解釈すれば逆方向に振れる。売買代金13.2億円は流動性ルールの下限をやや上回る程度で、板は厚くないため寄り付きの値動きが荒くなりやすい。売出価格決定は9月上旬で、翌日1日で完結する材料ではない。　【朝7:00更新】一方でPTSで既に-3.5%売られているため、寄りで売り込まれた後に買い戻しが入る「寄り底」の形になる可能性が高まっている点は注意。"
        },
        {
          "rank": 3,
          "code": "593A",
          "name": "ティアフォー",
          "side": "avoid",
          "stance": "S高引けだが夜間PTSが終値割れ・寄り付きは見送り",
          "confidence": "中",
          "confidenceScore": 58,
          "basis": "ルネサスとの協業でS高引け(+16.99%)・売買代金95.3億円と前日比7.4倍 × ただし夜間PTS 1,028円(終値1,033円比-0.5%、17:54)と買いが夜間に続いていない × 8/14発表の3Q決算は営業損失68億円",
          "scenario": "自動運転OSS『Autoware』とルネサス<6723>の次世代車載SoC『R-Car』を組み合わせ、レベル4対応のAIネイティブ・コンピューティング基盤を提供すると8/20に発表し、売買代金95.3億円(前日比7.4倍)を伴ってストップ高で引けた。株探のストップ高一覧に『一時』『配分』の表記はなく終日S高を維持しており、比例配分による寄り遅れの懸念は小さい。ただし量産想定は2027年後半と実際の収益寄与までの距離が遠く、8/14発表の3Q決算は営業損失68億円で業績の裏付けは乏しい。決め手となるのは夜間PTSが1,028円と終値1,033円をわずかに下回っている点で、S高で買えなかった需要が夜間に持ち越されていない形になっており、翌朝に高く寄ってからの利益確定売りに押される展開が起きやすい。寄り付きから飛び乗る形は見送りが基本シナリオ。　【朝7:00更新】夜間PTSは8/21 00:45時点で1,010円と終値1,033円比-2.23%まで下げ、17:54時点の1,028円(-0.5%)からさらに弱含んだ。S高で買えなかった需要が夜間に持ち越されていないという見立ては強まっている。CME先物が大阪比-855円のリスクオフ地合いもテーマ株の利益確定を促しやすく、寄り付きからの飛び乗りを見送る根拠は補強された。",
          "entry": "寄り付きでの新規は見送り。仮に上昇継続を見るなら、高寄り後にいったん売られてから寄り値を回復し、S高値1,033円を出来高を伴って上抜ける形を確認してからで、それ以前は根拠が薄い。",
          "invalidation": "ルネサス側からの追加開示や受注・量産時期の前倒しなど、収益寄与の距離を縮める新規情報が出た場合は見送りスタンスを見直す余地がある。",
          "risk": "見送り判断が外れる方向のリスクとして、自動運転・SDVはテーマ性が強く、翌日も連騰して二日目のS高となる展開はありうる。逆に飛びついた場合は、業績の裏付けが乏しいテーマ株の急騰後で、下げに転じたときの値幅も大きくなりやすい。"
        },
        {
          "rank": 4,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "buy",
          "stance": "約定回数1位の回転銘柄・寄り後の押し目のみ",
          "confidence": "中",
          "confidenceScore": 54,
          "basis": "SKハイニックスの40兆ウォン自社株取得・消却発表で3日ぶり反発(+6.01%) × 約定回数193,425回で本日の活況ランキング1位 × 売買代金2.34兆円 × ただし夜間PTS 52,100円(終値比-1.6%、17:53)と反落",
          "scenario": "SKハイニックスが40兆ウォン規模の自社株取得・消却と25〜27年累積FCFの50%超還元方針を発表しKOSPIが上昇したことを受け、前日までの2営業日で大きく水準を切り下げていた反動もあって8/20は+6.01%と3日ぶりに反発した。約定回数193,425回は2位フジクラ154,395回を大きく上回る本日の1位で、売買代金2.34兆円と回転が最も効く銘柄である点は変わらない。ただし夜間PTSは52,100円と終値比-1.6%に反落しており、日中の勢いは夜間に続いていない。加えて前日のSOX指数は-2.12%と2日続落中で、8/20の東京市場でも東エレク-64.36円・イビデン-37.88円と半導体製造装置は逆行安だった。方向の根拠は前日比で弱く、寄り後に押し目を作ってから買い戻しが入るかを確認する前提でのみ考えたい銘柄。　【朝7:00更新】無効化条件に置いていた「8/20夜の米国市場でSOX指数が再度大きく下げた場合」は発生せず、SOX指数は11,800.02(+0.52%)と指数全面安の中で逆行高となり3日ぶりに反発した。マイクロンがメモリー・AIリサーチへ100億ドルを投資すると発表しCEOが「AI成長にメモリーが欠かせない」と強調して+3.97%と急伸、メモリー系には明確な追い風が吹いている。ADRでもキオクシアHD(KXIAY)は+1.55%と、東エレク-3.23%・アドバンテスト-5.73%の装置株が売られる中で逆行高だった。ただし夜間PTSは8/20 23:58時点で52,180円と終値52,950円比-1.45%で、PTSの気配は米国市場の反発を織り込む前の水準である点に留意する。",
          "entry": "寄り付きから追いかけない。寄り後にいったん押した後、8/20終値52,950円を回復して定着する形が確認できてからが目安。",
          "invalidation": "日本時間20日夜の米国市場でSOX指数が再度大きく下げた場合はシナリオごと無効。寄り後に8/20安値50,000円を試す動きになった場合も撤退。",
          "risk": "1単元あたりの金額が大きく、値幅も1日で数千円動くため、同じ枚数でも損益のブレが他銘柄より格段に大きい。X上でも『値段が暴れる』『エルピーダ化』といった警戒論が出ているとおりデイトレ難易度は高い。SKハイニックスの株主還元は同社の業績とは直接関係しない他社材料であり、根拠としては間接的である点も割り引く必要がある。　【朝7:00更新】CME先物が大阪比-855円と指数は大きく下げて始まる見込みで、メモリー個別の追い風と指数の逆風が綱引きになる。寄り付きの方向が読みにくい局面。"
        },
        {
          "rank": 5,
          "code": "5713",
          "name": "住友金属鉱山",
          "side": "buy",
          "stance": "米金利低下・金先物急騰を背景にした貴金属物色の継続",
          "confidence": "中",
          "confidenceScore": 44,
          "basis": "米財務省の長期債バイバック増額→米長期金利急低下→金先物急騰で+10.76% × 東証プライム上昇率3位 × 売買代金498.1億円と流動性十分 × 東邦亜鉛+9.38%など貴金属セクター全体に資金流入",
          "scenario": "米財務省が残存10〜30年の既発債買い戻しの1回当たり上限を20億ドルから少なくとも40億ドルへ増額すると発表したことで超長期ゾーンの需給引き締まり観測が強まり、米長期金利が急低下して金先物が急騰した。これを受け8/20は金関連に資金が集中し、同社は+10.76%と東証プライム上昇率3位、東邦亜鉛も銀相場急伸で+9.38%となった。金利低下が主因の貴金属高であるため、日本時間20日夜の米国市場で長期金利の低下基調と金価格が維持されれば物色が翌日も続くというのが基本シナリオ。売買代金498億円と大型で寄り付きの流動性に不安がない点もプラン化の根拠。　【朝7:00更新】無効化条件に置いた「米長期金利が反転上昇し金先物が下落した場合はシナリオ取り下げ」のうち、金利側は実際に反転上昇した(10年債4.706%、+0.064)。一方で金先物は4,571.40ドル(+0.57%)と小幅ながら続伸しており、対イラン緊張による安全資産需要が下支えして下落はしていないため、条件は半分だけ満たされた状態。そもそも8/20の急騰の主因だった「金利低下」という前提が消えたため、根拠は明確に弱くなったと判断してスコアを58から44へ引き下げる。夜間PTSも8/20 23:58時点で10,590円と終値10,630円比-0.38%で買いは続いていない。原油高・中東リスクという資源セクター全体への追い風は残るものの、金利低下を根拠にした物色の継続は前提にしにくい。",
          "entry": "前日に既に+10.76%上昇しているため寄り付きからの追随は避ける。高く寄った後にいったん売られ、寄り安値を割らずに下げ止まる形を確認してからが目安。",
          "invalidation": "寄り値を割り込んで8/20の上昇分の半値(おおむね10,100円近辺)を試す動きになった場合は撤退。日本時間20日夜に米長期金利が反転上昇し金先物が下落した場合はシナリオを取り下げる。　【朝7:00更新】金利反転上昇はすでに現実化しているため、寄り後に8/20の上昇分の半値(おおむね10,100円近辺)を試す動きが出た時点で速やかに取り下げる。",
          "risk": "金利低下という外部要因に全面的に依存しており、米金利が戻せば同じ幅で剥落しうる。8/21寄り前の全国CPIが上振れして日本の金利上昇観測が強まると、非鉄・素材の物色が銀行株にローテーションする可能性がある。+10%上昇の翌日は利益確定売りが出やすく、寄り天のリスクが高い。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "3863",
            "name": "日本製紙",
            "tag": "資産売却・特別利益",
            "direction": "up",
            "headline": "保有するリンテック株式 約2,000万株を全て売出しで売却、27年3月期に売却益を計上へ。",
            "detail": "8/20 16:00開示。中期経営計画2030の「B/S最適化」に沿い、保有するリンテック<7966>株式の全て(単元未満株を除く約2,000万株)を売出しにより売却すると取締役会で決定。連結で投資有価証券売却益、単体で関係会社株式売却益を2027年3月期に計上する見込みとし、資金は有利子負債の削減を最優先に充てるとしている。リンテックは持分法適用関連会社から外れる。リンテックの8/20終値5,730円で単純計算すると売却規模は1,100億円超で、日本製紙自身の時価総額(終値1,364円)を大きく上回る計算になるが、売却益の具体的金額は「確定次第公表」で未開示。夜間PTSは1,540円(17:41)と終値比+12.9%と本日最大の反応。ただし当日の売買代金は6.9億円と薄く、翌朝は特別気配で寄り付きに時間がかかる・値が飛ぶ可能性が高いため、プランには含めていない。",
            "sources": [
              {
                "label": "株探 適時開示(保有株式の売却に関するお知らせ)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523845/"
              },
              {
                "label": "株探 銘柄ニュース 3863",
                "url": "https://kabutan.jp/stock/news?code=3863"
              }
            ]
          },
          {
            "code": "7966",
            "name": "リンテック",
            "tag": "株式売出し・自社株買い",
            "direction": "down",
            "headline": "日本製紙による発行済の約26%に相当する大型売出し、同時に10.55%上限の自社株買いを発表。",
            "detail": "8/20 16:00開示。売出株式数は17,095,500株(売出人＝日本製紙)で、自己株式を除く発行済株式総数 約6,550万株の約26%に相当する大型の需給イベント。売出価格は2026年9月1日〜3日のいずれかの日の東証終値に0.90〜1.00を乗じた価格を仮条件として決定される。需給緩和策として同日、取得総数6,910,000株(発行済の10.55%)・取得価額総額300億円を上限とする自己株式取得を決議し、8/24〜8/26にToSTNeT-3で実施予定。同時開示の27年3月期1Q決算短信は8/18公表分の期中レビュー完了に伴う再開示で数値自体は新規材料ではない。売出しは発行済の1/4超と規模が大きく9月上旬の価格決定までディスカウント方向の需給圧力が意識されやすい一方、300億円の自社株買いが下支えとなり方向感は両面ある。",
            "sources": [
              {
                "label": "株探 適時開示(株式の売出し並びにその他の関係会社等の異動)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260819523356/"
              },
              {
                "label": "株探 適時開示(自己株式取得に係る事項の決定)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260819523357/"
              }
            ]
          },
          {
            "code": "6503",
            "name": "三菱電機",
            "tag": "M&A",
            "direction": "up",
            "headline": "米PCI Energy Solutionsを14億米ドルで完全子会社化、スマートエナジー領域を強化。",
            "detail": "8/20 15:30開示。北米中心にエネルギー事業者向けの電力取引・発電/送配電運用・需給計画・リスク管理ソフトを提供する米PCI Energy Solutionsの全持分を14億米ドル(1ドル158円換算で約2,200億円)で取得し完全子会社化することで合意。規制当局承認等を経て2026年中の完了見込み。PCIは需要予測・発電スケジューリング・電力トレーディングに強みを持ち、米国市場の発電量の60%が同社プラットフォームを使用しているとされる。2026年5月29日公表の新中期経営戦略で注力領域に掲げた「スマートエナジー」の強化が狙いで、データセンター需要拡大に伴う米電力インフラ関連テーマにも合致。夜間PTSは5,689.8円(17:47)と終値比+0.6%。時価総額が大きいため株価インパクトは限定的とみられるが、電力・電線・エネルギー関連の物色材料になり得る。",
            "sources": [
              {
                "label": "株探 適時開示(米国PCI Energy Solutionsの完全子会社化)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523603/"
              }
            ]
          },
          {
            "code": "4259",
            "name": "エクサウィザーズ",
            "tag": "承認プロセス進展",
            "direction": "up",
            "headline": "子会社ExaMDの認知機能AI診断支援アプリ(SaMD)でPMDA「先駆け総合評価相談」の申込みが受理。",
            "detail": "8/20 15:30開示。完全子会社ExaMDが開発中の「認知機能AI診断支援アプリ(SaMD)」について、PMDAへの先駆け総合評価相談の申込みが2026年8月20日付で受理され相談を開始。同製品はスマートフォン等で取得した音声から認知機能を分析するプログラム医療機器で、2025年2月7日に革新的プログラム医療機器指定制度の優先審査対象に指定済み。治験は2026年8月に計画した全症例の観察を終了し、現在データ固定・統計解析中で、製造販売承認申請・承認取得に向けた準備を加速するとしている。8/20は日中も+3.36%と買われ、夜間PTSは823円(17:47)と終値比+2.9%。承認取得そのものではなく相談開始段階である点は割り引いて見る必要がある。売買代金7.8億円と板は薄い。",
            "sources": [
              {
                "label": "株探 適時開示(先駆け総合評価相談の開始)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523694/"
              }
            ]
          },
          {
            "code": "456A",
            "name": "HUMAN MADE",
            "tag": "海外出店",
            "direction": "up",
            "headline": "2027年春、中国・上海に中国初のHUMAN MADE旗艦店を100%子会社の直営でオープン。",
            "detail": "8/20 16:00開示。100%子会社の人承创(上海)时装有限公司の直営店として、2027年春に上海へ中国初の旗艦店をオープンすると発表。これに伴い現地パートナーが運営していた「HUMAN MADE HUAIHAI」は2026年9月30日をもって閉店し、直営化による中国本格展開へ移行する。開示文に業績への影響額の記載はなく、中国市場開拓への思惑先行の側面が強い点は留意。日中の株価反応は+0.29%と限定的だったが、夜間PTSは1,450.1円(17:55)と終値1,362円比+6.5%と大きく買われている。売買代金6.1億円と薄い。",
            "sources": [
              {
                "label": "株探 適時開示(中国初の旗艦店オープン)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523693/"
              }
            ]
          },
          {
            "code": "4951",
            "name": "エステー",
            "tag": "自社株買い",
            "direction": "up",
            "headline": "発行済の8.06%・170万株を上限とする自己株式取得を決議、8/21朝のToSTNeT-3で買付け。",
            "detail": "8/20 16:30開示。取得する株式の総数170万株(自己株式を除く発行済株式総数の8.06%)、取得価額の総額26億100万円を上限とする自己株式取得を決議。8月21日午前8時45分の東証ToSTNeT-3において買付けを委託する(当該取引時間限りの注文)で、取得結果は8/21 8:45の取引終了後に公表予定。取得理由は「株主より保有株式を売却する意向がある旨の連絡を受け、当該売却による短期的な需給への影響を緩和するため」と明記されており、大株主の売却分を立会外で一括吸収する形。発行済の8%規模の消却余地が生じEPS押し上げ要因となる一方、既存株主の売却自体は事実で、寄り後の需給は買付結果の公表次第。売買代金0.4億円と極めて薄い。",
            "sources": [
              {
                "label": "株探 適時開示(自己株式の取得及びToSTNeT-3による買付け)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523780/"
              }
            ]
          },
          {
            "code": "3967",
            "name": "エルテス",
            "tag": "希薄化解消",
            "direction": "up",
            "headline": "第7回新株予約権を消却・第8回が失効し、発行済株式の14%に当たる潜在株式を縮減。",
            "detail": "8/20 16:00開示。第7回新株予約権を8/20付で取得・消却、第8回新株予約権は8/7に失効し、合計860,700株の潜在株式を縮減。これは発行済株式6,220,880株の約14%、既存の潜在株式1,300,400株の66%に相当し、会社側は将来の完全希薄化後EPSを13%押し上げると説明している。長らく上値を抑えてきたワラントによるオーバーハングが大幅に軽減される形で、需給改善・EPS改善の両面でポジティブ。ただし当日の売買代金は0.1億円と極端に薄く、夜間PTSの上位・下位ランキングにも入っておらず市場の反応は寄り付きを待つ必要がある。",
            "sources": [
              {
                "label": "株探 適時開示(第7回新株予約権の取得及び消却)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523592/"
              }
            ]
          },
          {
            "code": "7603",
            "name": "ジーイエット",
            "tag": "下方修正",
            "direction": "down",
            "headline": "27年2月期通期を営業黒字350百万円→17.3億円の営業赤字へ大幅下方修正、最終も赤字転落。",
            "detail": "8/20 15:30開示。通期連結予想を売上高20,300百万円→18,000百万円(△11.3%)、営業利益350百万円→△1,730百万円、経常利益400百万円→△1,600百万円、親会社株主帰属当期純利益900百万円→△1,180百万円(1株15円44銭の黒字→15円22銭の赤字)へ修正。上期累計も売上9,500→8,500百万円、営業利益50→△860百万円と大幅悪化。同時にCLANE DESIGN株式会社の株式取得も開示している。8/20終値は47円(前日比変わらず)で夜間PTSは45.5円(17:54)と-3.2%。低位株のため値幅は小さく、売買代金0.4億円と板も薄い。",
            "sources": [
              {
                "label": "株探 適時開示(業績予想の修正)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523738/"
              }
            ]
          },
          {
            "code": "7794",
            "name": "イーディーピー",
            "tag": "希薄化",
            "direction": "down",
            "headline": "行使価額修正条項付新株予約権(MSワラント)が大量行使、30万株が新たに交付。",
            "detail": "8/20 15:30開示。2026年6月16日に発行した第18回新株予約権について、8月17日から8月20日までの間に3,000個(発行総数の10.00%)が行使され30万株が交付された。前回開示時点の未行使は7,500個で、現時点の未行使残は4,500個。行使ペースが速く残存分による追加の希薄化圧力が継続する構図で需給面ではマイナス材料。株価水準が下がるほど行使価額も下方修正される仕組みのため、下値での売り圧力が意識されやすい。ただし定期開示の性格が強くサプライズ度は低い。夜間PTSは935円(17:47)と終値比-1.4%。",
            "sources": [
              {
                "label": "株探 適時開示(行使価額修正条項付新株予約権の大量行使)",
                "url": "https://kabutan.jp/disclosures/pdf/20260820/140120260820523680/"
              }
            ]
          },
          {
            "code": "6543",
            "name": "日宣",
            "tag": "上方修正",
            "direction": "up",
            "headline": "27年2月期上期経常を210百万円→285百万円へ35.7%上方修正、一転増益で5期ぶり最高益更新へ。",
            "detail": "8/20 15:30開示。27年2月期第2四半期(中間期)連結予想を、営業利益200→235百万円(+17.5%)、経常利益210→285百万円(+35.7%)、中間純利益140→185百万円(+32.1%)へ上方修正。売上高3,000百万円は据え置き。前年同期実績(経常243百万円)に対して一転増益となる。理由は新執行役員体制下での生産性向上・原価管理徹底と高利益率案件の受注、連結子会社アスティのPMI進捗、加えて原油高で持分法適用会社ホームタウンエナジーが保有する電力先物の評価益が想定を上回ったこと。通期・配当予想は据え置き。株探の「本日の【サプライズ決算】速報」で引け後発表分の最高益上方修正銘柄として唯一取り上げられている。ただし8/20の出来高はわずか1,000株・売買代金0.0億円と極めて薄商いで、寄り付きが飛びやすい点に注意。",
            "sources": [
              {
                "label": "株探 本日の【サプライズ決算】速報 (08月20日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608201101"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "593A",
            "name": "ティアフォー",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "ルネサスと協業しSDV向けAIネイティブ・コンピューティング基盤を構築すると発表。",
            "detail": "20日はストップ高引け。出来高9,613,200株、売買代金95億3,300万円で前日比7.4倍と急増。自動運転OSS「Autoware」とルネサス<6723>の次世代車載SoC「R-Car」を組み合わせ、レベル4対応の拡張性の高いソリューションを提供すると20日に発表したのが買い材料で、2027年後半の量産を想定。株探のストップ高一覧では「一時」「配分」の表記はなく、終日S高を維持して比例配分にはならず通常の引け。ただし8/14発表の3Q決算は営業損失68億円で、期待先行の面は残る。",
            "sources": [
              {
                "label": "株探 ストップ高",
                "url": "https://kabutan.jp/warning/?mode=3_1"
              },
              {
                "label": "株探 話題株ピックアップ【夕刊】(8/20)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608200945"
              }
            ]
          },
          {
            "code": "5240",
            "name": "monoAI technology",
            "tag": "ストップ高・値上がり率1位",
            "direction": "up",
            "headline": "値上がり率トップのS高だが当日の新規開示はなく、AI関連の需給主導。",
            "detail": "値上がり率1位かつストップ高引け。出来高3,862,000株、売買代金9億1,100万円で前日比8.0倍。当日の新規開示・ニュースはなく、株探ランキングでも「人工知能 関連」のテーマ表記のみで個別材料は付いていない（8/14に『フィジカルAI事業の開始』を開示、8/17に東証が信用取引の臨時措置を解除しており、その延長線上の需給主導と見られる）。ストップ高一覧に「一時」「配分」の記載はなくS高比例配分ではない。売買代金9億円台と薄く、値幅は荒い。",
            "sources": [
              {
                "label": "株探 ストップ高",
                "url": "https://kabutan.jp/warning/?mode=3_1"
              },
              {
                "label": "株探 monoAI ニュース",
                "url": "https://kabutan.jp/stock/news?code=5240"
              }
            ]
          },
          {
            "code": "9552",
            "name": "クオンツ総研ホールディングス",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "AI関連のプライム銘柄としてS高、当日の個別材料はなく需給主導。",
            "detail": "ストップ高引けで値上がり率6位。出来高918,200株。株探の値上がり率ランキングでは「人工知能 関連」のテーマ表記だけで個別ニュース欄は空欄＝当日の新規材料は確認できず、材料不明（需給主導の可能性）。直近では8/14に26年9月期3Q累計最終46%増益（4-6月期は2.3倍増益）、7/21に自社株340万5,888株の消却を発表しており、これらの継続的な評価と見られる。ストップ高一覧に「一時」「配分」表記はなく終日S高を維持。",
            "sources": [
              {
                "label": "株探 ストップ高",
                "url": "https://kabutan.jp/warning/?mode=3_1"
              },
              {
                "label": "株探 クオンツ総研 ニュース",
                "url": "https://kabutan.jp/stock/news?code=9552"
              }
            ]
          },
          {
            "code": "264A",
            "name": "Schoo",
            "tag": "一時ストップ高",
            "direction": "watch",
            "headline": "一時ストップ高まで急騰したが引けでは剥がれ、当日の個別材料はなし。",
            "detail": "値上がり率9位。出来高2,335,700株、売買代金8億3,200万円で前日比7.1倍と急増。株探のストップ高一覧では現況「一時」＝ザラ場でS高をつけたが引けでは剥がれており比例配分にはなっていない。当日の適時開示・材料ニュースは確認できず材料不明（需給主導の可能性、8/14発表の3Q累計経常95%減益からの戻り・小型株物色の流れ）。売買代金8億円台で板は薄い。",
            "sources": [
              {
                "label": "株探 ストップ高",
                "url": "https://kabutan.jp/warning/?mode=3_1"
              },
              {
                "label": "株探 Schoo ニュース",
                "url": "https://kabutan.jp/stock/news?code=264A"
              }
            ]
          },
          {
            "code": "3350",
            "name": "メタプラネット",
            "tag": "出来高急増",
            "direction": "up",
            "headline": "ビットコイン急騰を受け「トレジャリー企業」に物色が広がり急反発。",
            "detail": "出来高55,691,200株は東証全体でも突出、売買代金140億3,900万円で前日比3.3倍。米財務省の国債バイバック上限増額発表で米長期金利が低下し、1BTC＝6万ドル台半ばから7万ドル近くまで上昇、約2カ月半ぶり高値を回復したことが背景。同じ仮想通貨トレジャリー物色でリミックスポイント<3825>+9.0%、TORICO<7138>、Def consulting<4833>も連れ高。BTC次第で日中も急変しやすい。",
            "sources": [
              {
                "label": "株探 話題株ピックアップ【夕刊】(8/20)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608200945"
              },
              {
                "label": "株探 値上がり率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_1"
              }
            ]
          },
          {
            "code": "7138",
            "name": "TORICO",
            "tag": "売買代金急増",
            "direction": "watch",
            "headline": "仮想通貨関連としてビットコイン高に反応、売買代金が前日比45.4倍。",
            "detail": "出来高4,718,500株、売買代金6億8,800万円で前日比45.4倍と本日の売買代金増加率ランキング3位（上位1・2位はETFのため個別株では実質トップ）。個別の開示材料はなく、株探のテーマ表記は「仮想通貨 関連」。BTC急騰に伴うトレジャリー・仮想通貨関連の連想買いで、低位株ゆえに回転が効いた需給主導の動き。売買代金7億円弱と薄い。",
            "sources": [
              {
                "label": "株探 売買代金増加率ランキング(8/20)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608200938"
              }
            ]
          },
          {
            "code": "3907",
            "name": "シリコンスタジオ",
            "tag": "値上がり率上位・売買代金急増",
            "direction": "up",
            "headline": "AI関連の中核として物色、売買代金34億円と活況。",
            "detail": "値上がり率7位。出来高1,899,200株、売買代金34億1,600万円で前日比2.9倍。株探の表記は「人工知能 関連」のみで当日の個別開示はなく材料不明（需給主導の可能性）。8/10の株探特集『獅子奮迅の「エヌビディア」関連株、フィジカルAI戦国時代で躍動へ』で取り上げられた銘柄で、7月末以降たびたび急騰・S高を演じている値動きの荒い常連。",
            "sources": [
              {
                "label": "株探 値上がり率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_1"
              },
              {
                "label": "株探 シリコンスタジオ ニュース",
                "url": "https://kabutan.jp/stock/news?code=3907"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "約定回数1位",
            "direction": "up",
            "headline": "SKハイニックスの大型自社株買い発表と韓国株高を受け3日ぶり反発。",
            "detail": "約定回数193,425回で本日の活況ランキング1位（2位フジクラ154,395回を大きく上回る）。SKハイニックスが40兆ウォン規模の自社株取得・消却と、25〜27年累積FCFの50%超還元方針を発表しKOSPIが上昇。前日までの2営業日で大きく水準を切り下げていた反動もあり、自律反発狙いの買いが先行した。値幅・出来高とも大きくデイトレ回転が効く筆頭銘柄。",
            "sources": [
              {
                "label": "株探 活況(約定回数)ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              },
              {
                "label": "株探 話題株ピックアップ【夕刊】(8/20)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608200945"
              }
            ]
          },
          {
            "code": "219A",
            "name": "ハートシード",
            "tag": "値上がり率上位",
            "direction": "watch",
            "headline": "再生医療等製品の製造販売業許可申請を材料に上昇が継続。",
            "detail": "値上がり率12位。出来高871,300株、売買代金19億1,900万円で前日比2.6倍。8/17引け後に「再生医療等製品製造販売業の業許可申請」を開示し18日から大幅続伸となった流れが20日も継続。20日当日の新規開示はなく、材料の蒸し返し＋需給主導の色合いが強い。8/14発表の上期経常は5.5億円の赤字で、業績ではなくパイプライン進捗が買い材料。",
            "sources": [
              {
                "label": "株探 値上がり率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_1"
              },
              {
                "label": "株探 ハートシード ニュース",
                "url": "https://kabutan.jp/stock/news?code=219A"
              }
            ]
          },
          {
            "code": "5713",
            "name": "住友金属鉱山",
            "tag": "値上がり率上位(大型)",
            "direction": "up",
            "headline": "米長期金利急低下で金先物が急騰し、金関連株として資金が集中。",
            "detail": "東証プライム上昇率3位、値上がり率全体19位。米財務省が残存10〜30年の既発債バイバックの1回当たり買い入れ上限を20億ドルから少なくとも40億ドルへ増額すると19日に発表し、超長期ゾーンの需給引き締まり観測から米長期金利が急低下、金先物が急上昇したことが背景。同じ流れで東邦亜鉛<5707>が銀相場急伸を受け+9.4%となるなど貴金属関連に広く資金が流入した。",
            "sources": [
              {
                "label": "株探 話題株ピックアップ【夕刊】(8/20)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608200945"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "593A",
            "name": "ティアフォー",
            "tag": "X話題",
            "direction": "up",
            "headline": "ルネサスとの自動運転向け半導体(レベル4対応)協業でストップ高、X上の言及量が本日最多クラス。",
            "detail": "8/20はストップ高引け(終値1,033円・前日比+16.99%、売買代金95.3億円)。@nikkei の「ルネサスとティアフォーが自動運転向け半導体 レベル4に対応」報道が起点で、車載SoC『R-Car』搭載・2027年後半量産という具体材料がある。@yuikabutan が複数回にわたりPTSでの買いを連投、@52toushi「本日ストップ高。地味にうれしい」、@dam_of_my_heart が値上がり率3位として紹介するなど個人トレーダーの拡散が非常に活発。ただし8/14発表の3Q決算は営業損失68億円で、値動きは材料期待先行の面が強く、翌日の寄りは高寄り→利確売りの可能性を織り込む必要がある。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ティアフォー」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%86%E3%82%A3%E3%82%A2%E3%83%95%E3%82%A9%E3%83%BC"
              }
            ]
          },
          {
            "code": "5240",
            "name": "monoAI technology",
            "tag": "X話題",
            "direction": "up",
            "headline": "「フィジカルAI事業」「自律型AIエージェント」への期待でストップ高、値上がり率トップ。",
            "detail": "終値244円・+25.77%、出来高386万株でストップ高(@newj_market)。@fRiQZFgmPqFxeCo が「新規に開始したフィジカルAI事業への期待感や自律型AIエージェント等の材料が引き続き好材料視」と説明しており、業績インパクトが数字で示された類の材料ではなくテーマ性・思惑主導の色が濃い。一方で @Yamaoka_Kabu が「保有されている皆さん、ご注意ください」と警告的なポストをしており、X上でも強気と警戒が混在している点に留意。低位株かつ急騰後で値幅・変動が荒くなりやすい。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「monoAI」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=monoAI"
              }
            ]
          },
          {
            "code": "9552",
            "name": "クオンツ総研",
            "tag": "X話題",
            "direction": "up",
            "headline": "3Q好決算(最終利益+45.6%)を材料にストップ高だが、「材料なし」と受け取るポストも混在。",
            "detail": "+15〜16%でストップ高。@zairyoinvest が「10-6月期46%増益・4-6月期2.3倍増益」、@m_nsd が「3Q最終利益45.6%増」、@tokyosoken が「第3四半期決算好感」と決算を材料に挙げる一方、@sak_07_ は「クオンツ総研(旧M&A総研) 材料無く？S高 +16%」と投稿しており、市場参加者の間で急騰理由の認識が割れている。@9552JP は「MBOをやる意味が不明」とMBO思惑にも言及しているが裏取りできておらず噂レベル。決算という実材料はあるものの、S高まで買われた説明としては投機的思惑が上乗せされている可能性が高い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「クオンツ総研」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%AF%E3%82%AA%E3%83%B3%E3%83%84%E7%B7%8F%E7%A0%94"
              }
            ]
          },
          {
            "code": "3350",
            "name": "メタプラネット",
            "tag": "X話題",
            "direction": "up",
            "headline": "ビットコイン7.1万ドル台回復と米SLE買収発表のダブル材料で+16%、PTSでも続伸。",
            "detail": "X上の言及量は本日の日本株で最大級。自社CEOの @gerovich が8/18に「Super League Enterprise(Nasdaq: SLE)の支配持分を取得、社名をSuperplanetへ変更予定、2,100BTC+250万ドル出資」と発表しており、これは公式の一次情報。加えてBTC約71,000ドル突破を受け @metamame335 らが「前日比+16%、PTS268円」と報告、Japannext のPTSパフォーマンス1位・売買代金3位。@sutaho7777 は「特選株 3350 メタプラネット 218円→260円 毎朝1銘柄【完全デイトレ寄付き〜90分】」と宣伝的に投稿しており、この種の有料情報誘導ポストは煽りの可能性を割り引いて見る必要がある。株価はBTC次第で日中も急変しやすい。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「メタプラネット」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%A1%E3%82%BF%E3%83%97%E3%83%A9%E3%83%8D%E3%83%83%E3%83%88"
              }
            ]
          },
          {
            "code": "278A",
            "name": "テラドローン",
            "tag": "X話題",
            "direction": "watch",
            "headline": "防衛装備庁の迎撃ドローン採用発表が「明日にも」との思惑でX上が過熱。材料は未確認。",
            "detail": "@J1168241875955 が「迎撃ドローン発表は明日日中の可能性」、@Jnf_esuzuki が「防衛装備庁選定4社中、唯一の日本企業・製造企業」と投稿しているが、いずれも公式発表・一次ソースが確認できておらず現時点では完全に思惑・噂の段階。実際に8/21に発表がなければ失望売りに転じるリスクが高い。テクニカル面では @quattrokabukabu が「14,750円突破で三役好転」、@hiropilot166249 が「14,000円突破、明日15,000円期待」と強気を連投しており、煽り色の強いポストが目立つ。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「テラドローン」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%86%E3%83%A9%E3%83%89%E3%83%AD%E3%83%BC%E3%83%B3"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "デイトレーダーの言及量が断トツだが、値動きの荒さと「エルピーダ化」警戒論で強弱が激しく対立。",
            "detail": "「デイトレ 銘柄」検索で最頻出。@toraclimbing「キオクシアの売りでヘッジを掛けて。デイトレは勝ってる時でもシンドイ」、@tai_daytrade「値段の暴れる銘柄がとにかく苦手。キオクシアと太陽誘電が損失の1位2位」など、値幅取り妙味を認めつつ難易度の高さを訴える声が多い。@_berserkergang_ は「所詮はデイトレ銘柄でしかない。キオクシアはいずれ必ずエルピーダのようになる」と強い弱気論。明確な新規材料というより、半導体セクター全体の地合いに連動する需給銘柄。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「デイトレ 銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%87%E3%82%A4%E3%83%88%E3%83%AC%20%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "3905",
            "name": "データセクション",
            "tag": "X話題",
            "direction": "up",
            "headline": "AIデータセンター(液冷)の先行者利益を評価する声が増え、掲示板投稿数ランキング7位の注目度。",
            "detail": "8/20後場1,725円(+4.10%)、Yahoo!ファイナンス掲示板投稿数ランキング7位で個人の注目度が高い。@MINAHI7010 が「AIデータセンター先行稼働のメリット(液冷技術、参入障壁、長期顧客囲い込み)」と事業面を分析、@bunsuke2017 は「PER10倍未満、業績右肩上がりで買い増し」とバリュエーション面から強気。@atsushi_aim929 の「買わない理由がない日本株6選」で4位という煽り気味のランキング投稿もあり、この手のリスト系ポストは根拠が薄い点に注意。当日の新規IR材料は確認できず、テーマ人気と需給主導。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「データセクション」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%87%E3%83%BC%E3%82%BF%E3%82%BB%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3"
              }
            ]
          },
          {
            "code": "8995",
            "name": "誠建設工業",
            "tag": "X話題",
            "direction": "watch",
            "headline": "材料不明のまま連続ストップ高と暴落を繰り返す超高ボラ銘柄。仕手性を疑う声。",
            "detail": "株探の8/20ストップ高リストに名前があるが、同日のX上では @nocub_noturnip が「8/20ザラ場高ボラ銘柄:誠建設 38.9%」「陰線大きい銘柄:誠建設 -23.89%」と投稿、@SanchoNico49237 は「2連ストップ高のあとにこの暴落」と記しており、日中に極端な上下動があった。8/20の終値は1,701円(-11.17%、売買代金19.3億円)と、連続S高の反動で大きく下げて引けている。企業側からの新規IRや決算材料はX上でも一切示されておらず、完全に材料なしの需給・思惑だけで動いている銘柄。@asyu71pi や @otenba_musume_ が「明日の注目リスト」に入れているが、いずれも根拠の記載がない列挙型ポストで煽りの可能性を強く割り引くべき。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「誠建設」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E8%AA%A0%E5%BB%BA%E8%A8%AD"
              }
            ]
          }
        ]
      }
    ],
    "results": {
      "note": "寄り→大引けでは3勝2敗、寄り→9:30では2勝2敗1分。8/21の東京市場は寄り付きが最も安く、そこから終日買い戻される『寄り底・全面高』の一日で、CME先物の大幅安を織り込んだギャップダウンからの切り返しを取れたかどうかで明暗が分かれた。買い方向の3本(メタプラネット・キオクシア・住友金属鉱山)はいずれも寄り後の押し目を待つ設計が機能して勝ち、逆に売り方向のリンテックと見送りのティアフォーは『下を見ていた』ために外した。朝7:00更新でリンテックのスコアを上げ住友金属鉱山を下げた判断は、結果としては逆方向だった。地合いが一方向に振れる日は、個別材料の強弱より寄り付きの需給の傾きが支配的になるという教訓。",
      "items": [
        {
          "rank": 1,
          "code": "3350",
          "name": "メタプラネット",
          "side": "buy",
          "open": "289",
          "p30": "290",
          "close": "306",
          "gap": "+14.23%",
          "oc30": 0.35,
          "verdict30": "flat",
          "oc": 5.88,
          "verdict": "win",
          "note": "BTC7万2,500ドル台への一段高を映しPTS275円をさらに上回る289円で寄り、9:12〜9:30は284〜291円で膠着(oc30+0.35%)したが寄り値を割らず、想定した『寄り値を維持できるか』の条件を満たしてから15:17に高値310円まで上昇。シナリオ通りの展開。"
        },
        {
          "rank": 2,
          "code": "7966",
          "name": "リンテック",
          "side": "sell",
          "open": "5,230",
          "p30": "5,310",
          "close": "5,490",
          "gap": "-8.73%",
          "oc30": 1.53,
          "verdict30": "lose",
          "oc": 4.97,
          "verdict": "lose",
          "note": "発行済26%の大型売出しを嫌気して-8.73%の大幅GDで寄ったところが当日の安値(5,220円)となり、以降は300億円の自社株買いが意識されて終日戻り歩調。risk欄に挙げた『寄り底になる可能性』が的中し、売り方向の判定は外れた。"
        },
        {
          "rank": 3,
          "code": "593A",
          "name": "ティアフォー",
          "side": "avoid",
          "open": "1,003",
          "p30": "1,077",
          "close": "1,057",
          "gap": "-2.90%",
          "oc30": 7.38,
          "verdict30": "lose",
          "oc": 5.38,
          "verdict": "lose",
          "note": "夜間PTSの弱さ(-2.23%)を根拠に見送りとしたが、-2.90%で安く寄った直後から買われ9:44に1,110円(寄り比+10.7%)まで急伸。S高翌日の押し目買い需要を過小評価しており、見送り判断は明確に外れた。"
        },
        {
          "rank": 4,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "buy",
          "open": "51,950",
          "p30": "53,690",
          "close": "54,320",
          "gap": "-1.89%",
          "oc30": 3.35,
          "verdict30": "win",
          "oc": 4.56,
          "verdict": "win",
          "note": "CME先物安を受け-1.89%で寄ったが安値も寄り値と同時刻(09:01)で、entry条件の『前日終値52,950円の回復と定着』は9:05のバー(53,280円)で早々に成立。マイクロンのAIメモリー投資という朝更新で確認した追い風が効き、13:01に55,470円まで上昇した。"
        },
        {
          "rank": 5,
          "code": "5713",
          "name": "住友金属鉱山",
          "side": "buy",
          "open": "10,420",
          "p30": "10,525",
          "close": "10,760",
          "gap": "-1.98%",
          "oc30": 1.01,
          "verdict30": "win",
          "oc": 3.26,
          "verdict": "win",
          "note": "金利低下という前提が崩れたとしてスコアを58→44へ下げたが、対イラン緊張による資源高が残り-1.98%の寄りが安値。ただし9:15の10,780円から9:30には10,525円まで押すなど値動きは荒く、無効化ラインの10,100円には接近しなかった。引き下げ判断は結果的に逆方向だった。"
        }
      ]
    }
  },
  {
    "date": "2026-08-19",
    "targetDate": "2026-08-20",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8/19(水)の東京市場は日経平均が前日比2,134円31銭安(-3.16%)の6万5,326円42銭と大幅続落し、終値ベースで8/7以来約2週間ぶりに6万6,000円台を割り込んだ。始値6万6,812円27銭→高値6万6,833円51銭(寄り天)→安値6万5,133円98銭とほぼ安値引けで、下げ幅は一時2,300円を超えた。前日の米国市場でフィラデルフィア半導体株指数(SOX)が-4.98%と急落したことが直撃し、ソフトバンクG(寄与-485.13円)・アドバンテスト(-202.74円)・東京エレクトロン(-172.97円)・キオクシア(-168.95円)とAI半導体の主力が総崩れ。ソフトバンクGは個人向け社債1兆円(利率4%台後半観測)発行準備の報道で利払い負担が懸念され-10.34%と値下がり寄与トップになった。東証33業種のうち31業種が下落し、非鉄金属-8.33%・ガラス土石-5.40%・機械-5.10%・銀行-4.64%とAIインフラと景気敏感が売られ、上昇は医薬品+0.78%と海運+0.23%の2業種のみ。プライムは値上がり360・値下がり1,152で7割超が下落、売買代金は約10兆1,151億円と商いを伴った下げだった。前2営業日で計3,894円下げ、8/10からの5連騰分をすべて返上した形。\n\n【8/20(木)朝7時更新】日本時間19日夜の米国市場ではダウが4日ぶりに反発した(+0.22%)。米財務省が長期債(残存10〜30年)を対象とする流動性支援目的の買い戻しオペの1回あたり上限を20億ドルから少なくとも40億ドルへ倍増すると発表し、前日急上昇していた米長期金利が急低下(10年債4.637%、30年債5.183%)したことが相場を支えた。ただし中身はディフェンシブ・バリューへのローテーションで、SOX指数は-2.12%と2日続落し、ブロードコム-4.61%・AMD-3.71%・アプライドマテリアルズ-3.53%と製造装置/ロジックの下げがきつい。オープンAIの第2四半期が売上18%増ながら赤字拡大で期待を下回ったと報じられたことがAI関連の重荷になった。大証日経225先物ナイトセッションは66,130円(+650)、CME円建ても66,225円で、日経平均現物終値を約800〜900円上回る水準。一方でドル円は159円台後半から158.1円へ約1円50銭の円高が進んでいる。",
      "points": [
        {
          "label": "日経平均",
          "value": "65,326.42円 (-2,134.31 / -3.16%) 大幅続落",
          "note": "始値66,812.27円→高値66,833.51円→安値65,133.98円と寄り天の安値引け。日中値幅1,699.53円。マイナス寄与度はソフトバンクG-485.13円、アドバンテスト-202.74円、東エレク-172.97円、キオクシア-168.95円。プラス寄与はメルカリ+9.29円、コナミG。前2営業日で計3,894円下落し8/10からの5連騰分を全て消した"
        },
        {
          "label": "TOPIX",
          "value": "4,012.31pt (-127.91 / -3.09%)",
          "note": "始値・高値ともに4,107.74pt(寄り天)、安値4,005.45ptで4,000pt台をぎりぎり維持。日経平均とほぼ同率の下げで、下落が半導体だけでなく銀行・機械・非鉄へ広く波及したことを示す"
        },
        {
          "label": "グロース250",
          "value": "742.28pt (-15.91 / -2.10%)",
          "note": "大幅続落。始値752.37→高値752.86→安値737.34。プライム(-3.09%)より下げ率は小さく相対的に耐えた。グロース250先物9月限は734pt(-12pt)"
        },
        {
          "label": "プライム売買代金",
          "value": "約10兆1,151億円 (出来高25億1,136万株)",
          "note": "出来高は前日の22億1,462万株から増加し売り一巡感なき下落。値上がり360・値下がり1,152・変わらず38で値下がりが7割超。売買代金トップはキオクシアで2兆4,684億円。※円建て代金は日経の大引け記事経由の数値"
        },
        {
          "label": "NYダウ(前日8/19)",
          "value": "53,463.05ドル (+119.65 / +0.22%) 4日ぶり反発",
          "note": "米財務省が長期利付債の買い戻しオペ上限を20億ドル→少なくとも40億ドルへ倍増と発表し米長期金利が急低下したことが支え。7月FOMC議事要旨は『多くの参加者がインフレ低下が進まなければ追加引き締めが必要』との内容だったが、警戒したほどタカ派ではないとの受け止め。S&P500は7,707.98(+16.22 / +0.21%)"
        },
        {
          "label": "ナスダック(前日8/19)",
          "value": "26,331.09 (+41.38 / +0.16%)",
          "note": "小幅高だが上昇の中身は医薬・バイオ(モデルナ・メルクが悪性黒色腫ワクチンの第3相成功で急伸)と小売(ターゲット・ロウズの好決算)で、ハイテク主導ではない。VIXは14.89(-6.00%)まで低下しリスク警戒は後退"
        },
        {
          "label": "SOX指数(前日8/19)",
          "value": "11,738.22 (-254.24 / -2.12%) 2日続落",
          "note": "★東京の半導体株に直結。始値12,063.85→安値11,633.79と安値圏引け。ブロードコム-4.61%、AMD-3.71%、アプライドマテリアルズ-3.53%、アーム-1.57%、エヌビディア-0.99%、マイクロン-0.39%。オープンAIの第2四半期が売上前四半期比+18%ながら赤字拡大で期待外れと報じられたことが主因。ただし時間外ではエヌビディア+0.24%と下げ止まり"
        },
        {
          "label": "日経225先物(夜間)",
          "value": "66,130円 (+650) ※大証9月限・8/20 6:00の夜間取引終値",
          "note": "日経平均現物終値65,326.42円を約804円上回る。ミニ66,200円(+725)、TOPIX先物4,044pt(+31.5)、グロース指数先物746(+12)。出来高13,477枚"
        },
        {
          "label": "CME日経先物",
          "value": "66,225円 (円建てNIY 9月限・日本時間8/20 5:59時点)",
          "note": "★寄り付きのギャップ目安。大証ラージ9月限の8/19日中清算値65,480円に対し約+745円、現物終値比では約+900円高。日中高値66,890円/安値65,140円と振れは大きかった。寄り付きは66,000〜66,300円近辺=+700〜+950円程度のギャップアップが目安だが、8/19の下げ幅2,134円のうち4割程度を取り戻すにとどまり全値戻しではない"
        },
        {
          "label": "ドル円",
          "value": "1ドル=158.11円 (8/19 17:48の159.08円から約1円の円高) ※8/20 7:06時点",
          "note": "★19日NY時間に急落。米財務省の買い戻しオペ倍増で米長期金利が急低下しドル売りが優勢となり一時158.05円まで下落。NY終値158.17円(始値159.61/高値159.64/安値158.05)。日銀の9月・10月への利上げ前倒し観測も円高を支援。200日線に到達しており割り込めば介入時の安値155円台前半が意識される。ユーロ円は184.70円。輸出・自動車には逆風"
        },
        {
          "label": "金利(日本・米国)",
          "value": "日本10年債 2.890% (-0.055) / 米10年債 4.637% (-0.067) / 米30年債 5.183% (-0.100)",
          "note": "米財務省の買い戻しオペ拡大を受けて日米ともに長期金利が低下。前日まで世界的な長期金利上昇がAI関連の上値を抑える構図だったため、この低下は株式にとってプラス材料。ただし日銀の早期利上げ観測は残り銀行株は綱引き"
        },
        {
          "label": "原油・金",
          "value": "WTI 84.39ドル/バレル (+0.33 / +0.39%) / NY金 4,545.30ドル (+124.70 / +2.82%)",
          "note": "金は長期金利低下とドル安で急反発し金鉱・非鉄に追い風。原油は日中一時85.84ドルまで上昇後に押し戻された。ホルムズ海峡ではイランが数週間以内の攻撃を警告する一方、米国がタンカーを通過させる作戦を実行中と報じられ上値は限定的。ビットコインは68,283ドル(+5.78%)と急騰"
        },
        {
          "label": "業種別騰落(東証33業種)",
          "value": "上昇2業種 / 下落31業種",
          "note": "上昇は医薬品+0.78%と海運業+0.23%のみ。下落率上位は非鉄金属-8.33%、ガラス・土石-5.40%、機械-5.10%、銀行業-4.64%、電気機器-3.97%。非鉄金属の-8.33%はフジクラ・古河電などAI向け電線/データセンター関連の急落を反映。下げが小さかったのは不動産-0.11%、水産・農林-0.25%、空運-0.44%"
        },
        {
          "label": "アジア市場",
          "value": "上海総合 3,990.30 (+7.65 / +0.19%) / 香港ハンセン 25,495.07 (+23.92)",
          "note": "上海は場中4日ぶり反落も終値ではプラス圏に戻し、ハンセンも小幅高。欧州株も前日の米株安の影響が限定的で小幅高。日本株の下げが際立つ形となった"
        }
      ],
      "outlook": "【8/20(木)朝7:00時点】先物主導では明確なリバウンド寄りで始まる。大証ナイト終値66,130円(現物比+804円)、CME円建て66,225円で、寄り付きは+700〜+950円程度のギャップアップが目安。ただし8/19の下げ幅2,134円のうち4割程度を取り戻す水準にとどまり全値戻しではない。注意すべきは戻りの『中身』で、米国市場の上昇はダウ+0.22%に対しSOXが-2.12%と2日続落しており、ブロードコム-4.61%・AMD-3.71%・アプライドマテリアルズ-3.53%と製造装置/ロジックの下げがきつい。オープンAIの第2四半期が期待外れと報じられたことでAI関連には戻り売り圧力が残るため、アドバンテスト・東エレク・レーザーテック・ソフトバンクGといった主力は先物ほど戻らず、寄り高後に売られる展開を警戒したい。加えてドル円が159円台後半→158.1円へ約1円50銭の円高となっており輸出・自動車には逆風。一方で米長期金利の急低下(10年債4.637%)、VIX低下(14.89)、NY金+2.82%、ビットコイン+5.78%というリスク選好の回復は、8/19に売られた内需・高配当・ディフェンシブや金鉱・非鉄への資金回帰を促しやすい。米国でも医薬バイオ(モデルナ・メルク)と小売(ターゲット・ロウズ)が買われており、ディフェンシブ/バリューへのローテーションが東京でも再現される可能性がある。イベントは8:50に7月貿易収支(市場予想-6,690億円、輸出+20.2%・輸入+25.7%)、10:00に中国LPR(1年3.00%・5年3.50%で据え置き予想)、20年物国債入札。海外は21:30に米新規失業保険申請(予想21.0万件)、日本時間20時にウォルマート決算(東京の引け後)。日経平均は5日線67,805円が上値の壁、25日線65,785円の奪回が当面の焦点で、寄り付き近辺は既に25日線を回復する水準にあたる。中期の最大イベントは8/26のエヌビディア決算と8/27からのジャクソンホール会合。寄り天リスクを意識し、寄り付き直後の飛びつきより半導体の戻り売り一巡と円高一服を確認してからの押し目対応が無難な地合い。",
      "sources": [
        {
          "label": "株探 日経平均19日大引け＝続落、2134円安の6万5326円",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608190849"
        },
        {
          "label": "株探 明日の株式相場に向けて＝AI関連に絡みつく戻り売りの呪縛",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608191057"
        },
        {
          "label": "株探 [PTS]ナイトタイムセッション17時30分時点",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608191059"
        },
        {
          "label": "株探 市場ニュース(トップ指標・業種別トレンド・外為速報)",
          "url": "https://kabutan.jp/news/marketnews/"
        },
        {
          "label": "米国株探 SOX指数 日足時系列",
          "url": "https://us.kabutan.jp/indexes/%5ESOX/historical_prices/daily"
        },
        {
          "label": "財経新聞 日経平均寄与度ランキング(大引け)",
          "url": "https://www.zaikei.co.jp/article/20260819/866554.html"
        },
        {
          "label": "財経新聞 8月19日日本国債市場",
          "url": "https://www.zaikei.co.jp/article/20260819/866548.html"
        },
        {
          "label": "みんかぶ ダウ平均は3日続落 ナスダックは大幅安＝米国株概況",
          "url": "https://fx.minkabu.jp/news/376450"
        },
        {
          "label": "日経 日経平均先物リアルタイムチャート",
          "url": "https://www.nikkei.com/marketdata/quote/JNICN/"
        },
        {
          "label": "株探 日経225先物：19日夜間取引終値＝1480円安、6万6060円",
          "url": "https://s.kabutan.jp/news/n202608190058/"
        },
        {
          "label": "株探 米国株概況(8/20)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608200053"
        },
        {
          "label": "株探 SOX指数",
          "url": "https://us.kabutan.jp/indexes/%5ESOX/"
        },
        {
          "label": "株探 日経225先物 夜間取引終値",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608200072"
        },
        {
          "label": "nikkei225jp CME日経先物",
          "url": "https://nikkei225jp.com/cme/"
        },
        {
          "label": "みんかぶFX NY為替",
          "url": "https://fx.minkabu.jp/news/376590"
        },
        {
          "label": "みんかぶFX NY債券",
          "url": "https://fx.minkabu.jp/news/376587"
        }
      ]
    },
    "themes": [
      "AI・半導体の急落と自律反発",
      "データセンター向け電線(古河電・フジクラ・住友電)",
      "法務AI(米AI弁護士のハルシネーション問題)",
      "光電融合・光通信デバイス",
      "自社株買い・株主還元強化",
      "AI投資の資金調達コスト上昇(SBG 1兆円社債)",
      "原油高・ホルムズ海峡(海運・資源)",
      "決算通過の材料出尽くし売り",
      "副首都関連の反動安",
      "ステーブルコイン決済"
    ],
    "prices": {
      "2317": {
        "close": "431",
        "change": "-0.46%",
        "turnover": "4.8億円"
      },
      "3076": {
        "close": "2,881",
        "change": "-1.87%",
        "turnover": "5.9億円"
      },
      "3196": {
        "close": "1,659",
        "change": "+1.65%",
        "turnover": "3.1億円"
      },
      "3329": {
        "close": "2,120",
        "change": "0.00%",
        "turnover": "0.1億円"
      },
      "3778": {
        "close": "3,915",
        "change": "-8.95%",
        "turnover": "77.5億円"
      },
      "3856": {
        "close": "460",
        "change": "+21.05%",
        "turnover": "1.6億円"
      },
      "3905": {
        "close": "1,657",
        "change": "-2.13%",
        "turnover": "211.2億円"
      },
      "3976": {
        "close": "714",
        "change": "+16.29%",
        "turnover": "2.4億円"
      },
      "4392": {
        "close": "1,403",
        "change": "+5.89%",
        "turnover": "164.1億円"
      },
      "4413": {
        "close": "3,035",
        "change": "+3.16%",
        "turnover": "40.5億円"
      },
      "5290": {
        "close": "1,129",
        "change": "-1.91%",
        "turnover": "1.0億円"
      },
      "5801": {
        "close": "3,770",
        "change": "-13.69%",
        "turnover": "1604.2億円"
      },
      "6027": {
        "close": "4,420",
        "change": "+18.18%",
        "turnover": "57.8億円"
      },
      "6327": {
        "close": "3,310",
        "change": "-15.88%",
        "turnover": "48.4億円"
      },
      "6521": {
        "close": "3,165",
        "change": "-5.80%",
        "turnover": "13.3億円"
      },
      "6524": {
        "close": "4,520",
        "change": "-8.32%",
        "turnover": "17.0億円"
      },
      "6822": {
        "close": "5,240",
        "change": "+5.86%",
        "turnover": "4.7億円"
      },
      "7751": {
        "close": "4,475",
        "change": "-0.56%",
        "turnover": "145.5億円"
      },
      "8698": {
        "close": "684",
        "change": "-1.30%",
        "turnover": "14.8億円"
      },
      "8995": {
        "close": "1,915",
        "change": "-19.54%",
        "turnover": "11.6億円"
      },
      "9221": {
        "close": "1,099",
        "change": "-5.83%",
        "turnover": "5.4億円"
      },
      "9984": {
        "close": "5,227",
        "change": "-10.34%",
        "turnover": "2677.2億円"
      },
      "335A": {
        "close": "408",
        "change": "+23.64%",
        "turnover": "5.2億円"
      },
      "285A": {
        "close": "49,950",
        "change": "-12.60%",
        "turnover": "24684.8億円"
      }
    },
    "plans": {
      "note": "【8/20朝7:00更新】夜間の材料を反映してスコアを調整した。大証ナイト66,130円・CME66,225円と先物は現物比+800〜900円で、寄り付きは大きなギャップアップが見込まれる。ただし米国の上昇はダウ+0.22%に対しSOXが-2.12%と2日続落で、オープンAIの第2四半期が期待外れと報じられたためAI・半導体には戻り売り圧力が残る。したがって『指数は戻るが半導体は戻り切らない』可能性を前提に、半導体・AI関連の買いプラン(キオクシア・北川精機)はスコアをほぼ据え置き〜微調整にとどめ、寄り付きからの追随ではなく高寄り後の押し目確認を条件とした。個別悪材料が進行したさくらインターネットは第二報とPTS-7.97%で方向の裏付けが強まったが、指数のリバウンド地合いでは売られ過ぎ銘柄が寄り底から反発するリスクも同時に高まるため、スコアは65にとどめている。全体としてギャップアップした寄り付きに飛びつくのが最も危険な形で、寄り後30分の値動きで戻りの本物度を確かめる姿勢が前提となる。",
      "items": [
        {
          "rank": 1,
          "code": "3778",
          "name": "さくらインターネット",
          "side": "sell",
          "stance": "不正アクセス第二報の悪材料進行・戻り売り目線",
          "confidence": "中",
          "confidenceScore": 65,
          "basis": "不正アクセス第二報(8/19 18:40)で対象が最大136万563アカウントに拡大 × 夜間PTS 3,603円(終値比-7.97%、23:58) × 当日-8.95%の下落継続",
          "scenario": "8/19 18:40更新の第二報で、レンタルサーバに加え顧客の契約情報を管理する『販売管理システム』への不正アクセスの可能性が新たに判明し、対象となり得る会員情報は最大136万563アカウント、一部顧客ではハッシュ化パスワードへのアクセス可能性まで確認された(データの外部持出しは現時点で未確認、カード情報は非保存)。夜間PTSは23:58時点で3,603円と終値比-7.97%で推移しており、寄り付きは大幅なギャップダウンで始まる可能性が高い。指数全体がリバウンドで始まる地合いでも個別の悪材料は優先されやすく、戻りの鈍さを確認しながらの戻り売り目線が基本シナリオ。8/20朝7時時点で第三報は出ていない。",
          "entry": "寄り付きから飛びつかない。ギャップダウンで寄った後、戻りが寄り値や前日終値の水準に届かず失速することを確認してから。寄り安値を出来高を伴って下抜く形が出た場面が目安。",
          "invalidation": "寄り値を明確に上回って推移し、出来高を伴って切り返す場合(悪材料出尽くし・アク抜け)は前提が崩れるため撤退。日中に会社側から影響範囲を限定する第三報が出た場合も同様。",
          "risk": "★朝の更新で追記: 2日で大きく下げPTSでも-8%まで売られており悪材料の織り込みがかなり進んでいる。指数が+700〜950円規模のギャップアップで始まる想定の地合いでは、売られ過ぎ銘柄への買い戻しが入って寄り底から急反発するリスクが大きい。逆に第三報で被害範囲がさらに拡大すれば値動きは一段と荒くなり、どちらにも振れやすい。"
        },
        {
          "rank": 2,
          "code": "5801",
          "name": "古河電気工業",
          "side": "buy",
          "stance": "個別の悪材料なしの連れ安からのリバウンド",
          "confidence": "中",
          "confidenceScore": 53,
          "basis": "個別の悪材料なしの連れ安(-13.69%) × 夜間PTS 3,850円(終値比+2.12%、00:41) × 米長期金利急低下・VIX低下によるリスク選好回復",
          "scenario": "8/19の-13.69%は同社固有の材料ではなくAI・半導体・光通信関連の全面安に連れたもので、TDnet開示・株探の材料ニュース・Web検索のいずれでも8/19夜〜8/20朝の個別ニュースは確認できなかった。夜間PTSは17:30時点で+2.7%、00:41時点で3,850円(+2.12%)と買い戻しが継続している。米長期金利の急低下(10年債4.637%)とVIX低下(14.89)でリスク選好が戻っており、売られ過ぎからの自律反発が基本シナリオ。",
          "entry": "寄り付きの水準を見てから、寄り安を作ってからの切り返しを確認する形。8/19の安値3,755円が下値の目安として意識されやすい。",
          "invalidation": "寄り値を割り込んで8/19安値3,755円を明確に下抜けた場合は撤退。米SOX指数が19日夜も続落した場合はシナリオを取り下げる。",
          "risk": "★朝の更新で追記: SOX指数が-2.12%と2日続落し、オープンAIの第2四半期が期待外れと報じられたことでAI・データセンター関連には戻り売り圧力が残る。指数が先物通りにギャップアップしても半導体・光関連だけ戻りが鈍い展開はありうる。ドル円が158.1円へ約1円50銭の円高となっている点も輸出比率の高い電線株には逆風。"
        },
        {
          "rank": 3,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "buy",
          "stance": "2日で-13%超の急落からの自律反発を寄り後の押し目で",
          "confidence": "中",
          "confidenceScore": 52,
          "basis": "2日で-13%超の急落 × SKハイニックスの40兆ウォン自社株取得・消却発表 × 夜間PTS +2.30%(ただし17:30の+4.5%から失速)",
          "scenario": "8/19は前日の米SOX指数急落とサンディスク9%安を受けて-12.60%と急落した。引け後にSKハイニックスが40兆ウォン規模の自社株取得・消却を発表したことが手掛かりとなり、PTSは16:06に51,800円、17:30に52,200円(+4.5%、日経平均構成銘柄でPTS値上がり率1位)まで買われたが、04:31時点では51,100円(+2.30%)と夜間高値から水準を切り下げている。急落後の自律反発を寄り後の押し目で拾うのが基本シナリオだが、朝の材料を踏まえると前提はやや弱まった。",
          "entry": "PTS水準どおり5万2,000円台のギャップアップで寄るなら、寄り付きの成行で追いかけるのではなく寄り後の押し目を待つ形。寄り値を維持できるかが最初の判断材料。",
          "invalidation": "日本時間19日夜の米国市場でSOX指数が再度大きく下げた場合はシナリオごと無効。寄り後に寄り値を割り込み、8/19安値4万9,580円を試す動きになった場合も撤退。",
          "risk": "★朝の更新で追記: PTSがピーク(+4.5%)から+2.3%まで失速しており買いの勢いが続いていない。加えてSOX指数が-2.12%と2日続落、ブロードコム-4.61%・AMD-3.71%と半導体本体の地合いが悪く、オープンAIの決算期待外れ報道もAI需要の思惑に水を差す。指数のギャップアップにつられて高く寄った後の寄り天リスクが高い。"
        },
        {
          "rank": 4,
          "code": "6327",
          "name": "北川精機",
          "side": "buy",
          "stance": "好決算での出尽くし売り一巡後の戻りを短期で",
          "confidence": "中",
          "confidenceScore": 52,
          "basis": "26/6期営業益+52.2%の好決算後の出尽くし売り(-15.88%) × 夜間PTS 3,510円(終値比+6.04%、23:55)で全体値上がり率上位",
          "scenario": "8/18引け後の決算(26/6期営業益9.49億円・前期比+52.2%、27/6期は12億円・+26.4%計画、年間配当25円へ増配)は内容自体が良いにもかかわらず、8/19は材料出尽くしと地合い悪化で-15.88%と急落した。夜間PTSでは3,510円(+6.04%)と対象銘柄の中で最も強く買い戻されており、行き過ぎた下げの修正が入るというシナリオは夜間の値動きで裏付けられた形。ただしPTS通りに寄れば既に+6%高の水準から始まることになる。",
          "entry": "寄り付き直後の飛びつきは避け、高寄り後にいったん売られたところで下げ止まりを確認してから。前日の下落幅に対する戻りの度合いと出来高を見て判断する。",
          "invalidation": "寄り値を割り込んで8/19安値3,280円を試す動きになった場合は撤退。AI・半導体セクター全体が再度売られる展開ならシナリオを取り下げる。",
          "risk": "★朝の更新で追記: 東証スタンダードの小型株で値幅が荒く、PTS通り+6%前後のギャップアップで寄れば利益確定売りが出やすく寄り天になりやすい。売買代金も主力より小さいため、寄りで値がつくのが遅れたり成行が滑るリスクがある。半導体関連としてSOXの2日続落の影響も受けうる。"
        },
        {
          "rank": 5,
          "code": "6027",
          "name": "弁護士ドットコム",
          "side": "avoid",
          "stance": "週間+57%の急騰後・PTSは反落で寄り付きは見送り",
          "confidence": "中",
          "confidenceScore": 50,
          "basis": "週間+57%の急騰・8/19はプライム上昇率トップ(+18.18%、一時S高) × 夜間PTS 4,360円(終値比-1.36%、23:33)で反落 × 新規IRなし",
          "scenario": "8/19は法務AIへの思惑(米国の『AI弁護士』ハルシネーション問題で同社Legal Brainの相対優位がクローズアップ)と8/12開示の4-6月期営業益+37%が重なりプライム上昇率トップとなったが、8/19夜〜8/20朝に新規のIR・ニュースは確認できず、夜間PTSも4,360円(-1.36%)と小幅反落した。買いの勢いが夜間に続いていないため、短期間で急騰した後の高値圏を寄り付きから追いかける形は見送りが基本シナリオ。",
          "entry": "寄り付きでの新規は見送り。上昇継続を見るなら、寄り安からの切り返しと4,420円の回復を確認してからで、それ以前は根拠が薄い。",
          "invalidation": "同社から法務AI事業に関する具体的な数値を伴う新規開示が出た場合は、見送りスタンスを見直す余地がある。",
          "risk": "★朝の更新で追記: PTSの下げ自体は-1.36%と限定的で、指数が大きくギャップアップして始まる地合いでは思惑買いが再燃してさらに上昇する可能性も残る。見送り判断が結果的に上昇を取り逃がす形になりうる点には留意。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "3778",
            "name": "さくらインターネット",
            "tag": "不正アクセス",
            "direction": "down",
            "headline": "不正アクセス第二報で会員情報136万アカウントに影響可能性が判明、夜間PTSは終値比さらに-7.1%。",
            "detail": "8/17公表のレンタルサーバー不正アクセスの調査継続中、新たに契約者情報・請求先情報を管理する『販売管理システム』への不正アクセスの可能性を確認し8/19 15:30に開示した。影響を受けた可能性のある会員情報は1,360,563アカウントで、一部顧客のハッシュ化パスワードへのアクセス可能性も確認されている(データの外部持出しは現時点で未確認)。8/9のレンタルサーバ不正アクセス検知より前に発生した事象で関連性を調査中、2027年3月期連結業績への影響は『現在精査中』と未定。株価は8/19に終値3,915円(-8.95%)と急落し、夜間PTSは3,636円(17:44)で終値比さらに-7.13%。売買代金77.5億円で流動性は高い。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=3778"
              },
              {
                "label": "適時開示PDF(第二報)",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819523094/"
              }
            ]
          },
          {
            "code": "7751",
            "name": "キヤノン",
            "tag": "自己株買い",
            "direction": "up",
            "headline": "8/20朝8時45分のToSTNeT-3で上限504万株・225.5億円の自己株買いを実施。",
            "detail": "8/19 17:00開示。2026年1月29日決議の自己株取得枠(上限5,400万株=発行済(自己株除く)の6.1%、総額2,000億円、取得期間2026年1月30日〜2027年1月29日)の一部として、8/20午前8時45分のToSTNeT-3で本日終値4,475円により上限5,040,000株・225億5,400万円の買付を委託する。取得結果は8/20 8時45分の取引終了後に公表される。同枠での8/19までの累計取得は38,496,700株・1,689億2,970万7,500円で枠の8割超を消化済み。8/19終値は4,475円(-0.56%)、売買代金145.5億円。寄り前に4,475円での実需買いが入る点が意識されやすい。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=7751"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819523205/"
              }
            ]
          },
          {
            "code": "6524",
            "name": "湖北工業",
            "tag": "技術開発",
            "direction": "up",
            "headline": "単結晶PLZT薄膜で超低駆動電圧・低損失の光変調器を開発、夜間PTSは終値比+3.5%。",
            "detail": "8/19 17:00開示。100%子会社エピフォトニクスとEpiPhotonics USAが、単結晶PLZT薄膜成膜技術とデバイス構造最適化により駆動電圧Vπ・L値0.2V・cm、光損失0.9dB/cmを同時実現した光変調器の開発に成功したと発表。100Gbpsを超える超高速光通信を低消費電力で実現可能とし、光電融合(生成AI・データセンター向け)の中核デバイス領域でシリコンフォトニクスやLN変調器に対抗する位置づけ。開発成果は国際会議CLEO 2026のPost deadline Paperに採択済み。業績影響への言及はなく不明。8/19は地合い悪化で終値4,520円(-8.32%)と急落したが、夜間PTSは4,680円(17:52)で終値比+3.54%と切り返している。売買代金17.0億円。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=6524"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819523211/"
              }
            ]
          },
          {
            "code": "6521",
            "name": "オキサイド",
            "tag": "設備投資",
            "direction": "up",
            "headline": "データセンター向けファラデー回転子の増産に14.55億円の設備投資を決定。",
            "detail": "8/19 16:30開示。生成AI普及に伴うデータセンター向け光通信市場の成長を背景に、光アイソレータの中核部品であるファラデー回転子の生産能力増強を決定した。第6工場(山梨県北杜市)に取得価額1,455百万円(予定)の生産設備を投資し、稼働開始は2027年2月期下半期中(予定)。ただし2027年2月期連結業績への影響は『軽微』で、2026年4月14日公表の業績予想の見直しは行っていない。前日8/18 18:30には先端半導体の微細加工向け深紫外フェムト秒レーザ開発の進展も開示しており2日連続の好材料。8/19は終値3,165円(-5.80%)、売買代金13.3億円。夜間PTSの気配は確認できず不明。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=6521"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819523181/"
              }
            ]
          },
          {
            "code": "3076",
            "name": "あいホールディングス",
            "tag": "決算",
            "direction": "down",
            "headline": "2026年6月期経常は39.2%増益で着地したが今期は6.7%減益見通し、夜間PTSは終値比-3.0%。",
            "detail": "8/19 15:30に2026年6月期決算を発表。連結経常利益は前の期比39.2%増の125億円に拡大し、直近3ヵ月の4-6月期(4Q)単独では前年同期比57.6%増の26.2億円、売上営業利益率も前年同期9.6%→10.1%に改善した。一方2027年6月期は前期比6.7%減の117億円と減益見通しを提示。年間配当は前期比15円増の140円へ増配方針。着地は良好だが今期ガイダンスが減益のため、株価は8/19に終値2,881円(-1.87%)、夜間PTSは2,794円(17:53)で終値比-3.02%と売られている。売買代金5.9億円で流動性は薄い。なお8/18には日本電計(9908)株の追加取得も開示済み。",
            "sources": [
              {
                "label": "株探 決算ニュース",
                "url": "https://kabutan.jp/news/?b=k202608190005"
              },
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=3076"
              }
            ]
          },
          {
            "code": "4413",
            "name": "ボードルア",
            "tag": "TOB",
            "direction": "watch",
            "headline": "MBO/TOB(買付価格2,970円)を上回る株価で推移し、鞘取り狙いの動きが出ている。",
            "detail": "8/19 08:00(寄り前)に日本語開示、17:55には同内容の英文版を開示。買付価格は2,970円。ただし8/19の終値は3,035円(+3.16%)でTOB価格を2.2%上回っており、夜間PTSも3,000円(17:36)とTOB価格超で推移している。TOB価格を上回る株価は『対抗提案・価格引き上げ期待』か『需給の歪み』のいずれかを織り込む形で、翌朝も鞘取り・逆日歩狙いの資金が入りやすい。売買代金40.5億円。引け後の新規開示ではないため材料の新鮮さは乏しいが、価格関係が特殊なため注視対象。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=4413"
              },
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=4413"
              }
            ]
          },
          {
            "code": "5290",
            "name": "ベルテクスコーポレーション",
            "tag": "市場変更申請",
            "direction": "up",
            "headline": "東証プライム市場への市場区分変更を申請、夜間PTSは終値比+3.8%。",
            "detail": "8/19 15:30開示。2025年11月13日に対応開始を公表していたプライム市場への変更申請について準備が整い、8/19付で東証に市場区分変更申請を行った。変更の可否と時期は東証の審査を経て決定されるもので現時点では未確定。プライム昇格はインデックス組入れによる需給改善期待につながりやすい。8/19は地合い悪化で終値1,129円(-1.91%)だったが、夜間PTSは1,172円(17:47)で終値比+3.81%と買われている。ただし当日の売買代金は1.0億円と極端に薄く、値動きが荒くなりやすい点は注意。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=5290"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819522922/"
              }
            ]
          },
          {
            "code": "9221",
            "name": "フルハシEPO",
            "tag": "立会外分売",
            "direction": "down",
            "headline": "8/20に30万株の立会外分売を実施、分売値段は終値比2.91%ディスカウントの1,067円。",
            "detail": "8/19 16:30開示。分売予定株式数300,000株、分売実施日は2026年8月20日(木)、分売値段1,067円(算定基準日8/19終値1,099円に対しディスカウント率2.91%)。買付申込限度は1人3,000株。主要株主1名からの売却意向を受け、流動性および流通株式比率の向上を目的とする。8/12に分売実施の予告を開示済みで今回は条件確定の開示。需給要因として当日の上値を抑えやすい一方、分売値段1,067円が短期的な下値の目安として意識されやすい。8/19は終値1,099円(-5.83%)、夜間PTSは1,097円(17:26)でほぼ終値並み。売買代金5.4億円。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=9221"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819523007/"
              }
            ]
          },
          {
            "code": "2317",
            "name": "システナ",
            "tag": "新規事業",
            "direction": "watch",
            "headline": "国内初としてSupermicroの短納期サーバー『Goldシリーズ』の取り扱い・販売強化を開始。",
            "detail": "8/19 16:00開示。米Super Micro Computerの正規販売代理店として、事前構成済みで倉庫から数日以内の出荷が可能な『Goldシリーズ』を中心としたサーバー・インフラ製品の販売と導入支援を国内初として本格化する。AI開発・データ解析需要拡大で高性能サーバーの調達に数ヶ月を要する課題に対し、キッティング・現地設置・動作検証までワンストップで提供する。売上寄与額や業績への影響は開示されておらず不明。AIサーバー関連のテーマ材料として反応する可能性はあるが、数値の裏付けがないため過度な期待は要注意。8/19は終値431円(-0.46%)、夜間PTSは433.9円(17:00)で終値比+0.67%。売買代金4.8億円。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=2317"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819522885/"
              }
            ]
          },
          {
            "code": "8698",
            "name": "マネックスグループ",
            "tag": "AI関連",
            "direction": "watch",
            "headline": "マネックス証券が主要証券会社初としてChatGPTプラグイン対応の『MONEX MCP Server』提供開始。",
            "detail": "8/19 18:00開示(引け後3時間後の発表で織り込み余地あり)。マネックス証券が主要証券会社として初めて、ChatGPTプラグイン対応の『MONEX MCP Server』の提供を開始すると発表した。生成AI経由で証券サービスにアクセスできる仕組みで、AI関連・フィンテックのテーマ材料になりやすい。業績への具体的な寄与額は開示されておらず不明。8/19は終値684円(-1.30%)、売買代金14.8億円で流動性は十分。夜間PTSの気配は確認できず不明。なお8/19は日経平均-3.16%の大幅安で銀行業-4.64%と金融全般に逆風だった点は考慮が必要。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=8698"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819523148/"
              }
            ]
          },
          {
            "code": "3196",
            "name": "ホットランドホールディングス",
            "tag": "M&A",
            "direction": "watch",
            "headline": "沖縄の飲食・給食事業を手がけるアメニティを全株取得し完全子会社化。",
            "detail": "8/19 16:00開示。沖縄県那覇市で沖縄料理居酒屋3店舗と給食・ケータリング事業を展開する株式会社アメニティの全株式(普通株式780株・A種類株式320株)を取得し、議決権所有割合100%の子会社とする。株式譲渡実行日は2026年8月31日(予定)。取得価額は守秘義務契約により非開示だが連結純資産の15%未満。アメニティの2026年5月期実績は売上高959百万円・経常利益85百万円・当期純利益85百万円で、純資産は△18百万円の債務超過状態。今期(2026年12月期)連結業績への影響は『現在精査中』で不明。規模が小さく取得価額も非開示のため反応は限定的とみられる。8/19は終値1,659円(+1.65%)と逆行高。売買代金3.1億円。",
            "sources": [
              {
                "label": "株探 銘柄ニュース",
                "url": "https://kabutan.jp/stock/news?code=3196"
              },
              {
                "label": "適時開示PDF",
                "url": "https://kabutan.jp/disclosures/pdf/20260819/140120260819523105/"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "急落",
            "direction": "down",
            "headline": "SOX指数の5%近い急落とサンディスク9%安に連動し売り気配スタートから続急落、売買代金は市場トップ。",
            "detail": "終値4万9,950円(-12.60%)。始値5万2,550円(09:12、売り気配スタート)、高値5万3,640円(10:10)、安値4万9,580円(14:15)で安値引け近辺。出来高4,807万6,900株、売買代金2兆4,684億円で市場トップ、約定回数19万8,693回と活況ランキングも1位。前日の米国市場でSOX指数が約5%下落して75日線を下抜け、株価連動性の高いサンディスクが9%安となったことが直撃した。5日・25日線ゴールデンクロス直後の急落で、5営業日の上昇分を2日で消したテクニカル悪化も指摘されている。夜間PTSは5万2,400円(17:47)で終値比+4.90%と反発しており、SKハイニックスの40兆ウォン自社株買い発表が手掛かりとされる。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=285A"
              },
              {
                "label": "株探 材料(寄り)",
                "url": "https://kabutan.jp/stock/news?code=285A&b=n202608190243"
              },
              {
                "label": "株探 材料(PTS上昇)",
                "url": "https://kabutan.jp/stock/news?code=285A&b=n202608190964"
              }
            ]
          },
          {
            "code": "9984",
            "name": "ソフトバンクグループ",
            "tag": "急落",
            "direction": "down",
            "headline": "個人投資家向けに1兆円規模の社債発行を準備との報道が利払い負担への懸念を呼び、日経平均の値下がり寄与トップ。",
            "detail": "終値5,227円(-10.34%)。始値5,530円、高値5,573円(09:07)、安値5,200円(13:50)とほぼ一本調子の下落で、出来高5,001万8,700株、売買代金2,677億円、約定回数8万3,553回。個人向け社債の発行額は1兆円で国内企業として過去最大規模、利率は4%台後半になるとの見方が出たため、中長期の巨額利払い負担がネガティブ視された。AIインフラへの過剰投資懸念がくすぶるタイミングと重なり、日経平均の値下がり寄与率トップ(寄与-485.13円)となった。夜間PTSは5,322円(17:55)で終値比+1.82%。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=9984"
              },
              {
                "label": "株探 本日の注目個別銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608190960"
              }
            ]
          },
          {
            "code": "5801",
            "name": "古河電気工業",
            "tag": "急落",
            "direction": "down",
            "headline": "AIデータセンター向け電線・光ケーブル関連の主力として、半導体全面安のあおりで急落。",
            "detail": "終値3,770円(-13.69%)で下落率3位。始値4,088円、高値4,113円(09:10)、安値3,755円(15:24)と大引け間際に安値を付ける弱い引け味。出来高4,116万6,700株、売買代金1,604億円、約定回数7万9,084回で活況ランキング6位。個別の悪材料ニュースは出ておらず、SOX指数急落を受けたAI・半導体/データセンター関連の全面安に連動したもの(フジクラ-9.73%、住友電-8.66%、JX金属-6.63%と非鉄金属セクターが-8.33%と一斉安)。8/6に今期経常43%上方修正・最高益上乗せを発表した人気株で、需給の巻き戻しが大きい。夜間PTSは3,883.5円(17:55)で終値比+3.01%。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=5801"
              },
              {
                "label": "株探 下落率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              }
            ]
          },
          {
            "code": "6327",
            "name": "北川精機",
            "tag": "急落",
            "direction": "down",
            "headline": "27年6月期の大幅増収増益・増配見通しを発表したが、決算通過の材料出尽くし感で大幅続落。",
            "detail": "終値3,310円(-15.88%)。始値3,285円、高値3,590円(09:32)、安値3,280円(09:27)と寄り直後に投げが出た後は安値圏でもみ合い。出来高141万4,300株、売買代金48.35億円、VWAP3,418.6円。前日引け後に26年6月期実績(売上高66億700万円、営業利益9億4,900万円=前の期比+52.2%、純利益7億5,000万円=同+90.1%)と27年6月期予想(売上高100億円=+51.3%、営業利益12億円=+26.4%、年間配当25円へ2円増配)を開示。AI・半導体関連(銅張積層板/多層基板成形用プレス装置)として人気化していた分、好決算でも出尽くし売りが優勢となった。夜間PTSは3,515円(17:44)で終値比+6.19%。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=6327"
              },
              {
                "label": "株探 材料",
                "url": "https://kabutan.jp/stock/news?code=6327&b=n202608190681"
              }
            ]
          },
          {
            "code": "6027",
            "name": "弁護士ドットコム",
            "tag": "ストップ高(一時)",
            "direction": "up",
            "headline": "米国の『AI弁護士』ハルシネーション問題で法務AIの優位性が意識され、全体波乱相場に逆行して一時ストップ高。",
            "detail": "終値4,420円(+18.18%)で東証プライムの上昇率トップ。11:20に4,440円のストップ高を付けたが引けは4,420円で『一時ストップ高』(引けはストップ高ではない)。出来高134万3,700株、売買代金57.84億円、VWAP4,304.4円、安値3,950円(09:17)から一気に切り上げた大陽線。材料は米国でAI弁護士による情報捏造(ハルシネーション)問題が取り沙汰され、自社データベースを基盤とする『Legal Brain』など法務AIの相対的優位性が意識されたこと。加えて8/12開示の26年4-6月期営業利益6億9,800万円(前年同期比+37%)の好決算が下支え。夜間PTSは4,300円(17:45)で終値比-2.71%と反落している。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=6027"
              },
              {
                "label": "株探 材料",
                "url": "https://kabutan.jp/stock/news?code=6027&b=n202608190410"
              },
              {
                "label": "株探 話題株ピックアップ【夕刊】",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608190885"
              }
            ]
          },
          {
            "code": "335A",
            "name": "ミライロ",
            "tag": "ストップ高(一時)",
            "direction": "watch",
            "headline": "『ミライロID』とヤマト運輸『クロネコメンバーズ』の連携を手掛かりに、低位株の値幅取り狙いの買いで一時ストップ高。",
            "detail": "終値408円(+23.64%)で8/19の値上がり率トップ。09:17に410円のストップ高を付けたが引けは408円で『一時S高』。始値336円・安値336円(09:00)からの急騰で、出来高129万1,600株、売買代金5.18億円、VWAP400.8円。材料は8/17ザラ場に発表した『ミライロID』とヤマトHD傘下ヤマト運輸『クロネコメンバーズ』のシステム連携で、発表直後の反応は限定的だったが、8/13引け後の26年9月期下方修正→8/14に上場来安値という下げ切った位置から値幅取り資金が流入した格好。夜間PTSは394円(17:54)で終値比-3.43%と反落しており、翌朝の追随は注意。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=335A"
              },
              {
                "label": "株探 材料",
                "url": "https://kabutan.jp/stock/news?code=335A&b=n202608190416"
              }
            ]
          },
          {
            "code": "3856",
            "name": "Abalance",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "延期されていた26年3月期決算をようやく発表し、最終利益77億2,200万円で大引けストップ高。",
            "detail": "終値460円(+21.05%)でストップ高引け。出来高41万3,700株、売買代金1.62億円、VWAP391.8円、安値358円(11:24)からの急変で日中値幅が大きい。12:30に延期されていた26年3月期決算(売上高1,201億6,900万円、営業利益139億2,800万円、最終利益77億2,200万円)を開示し、13:21ごろからストップ高買い気配に張り付いた。ただし同日13:45に『財務報告に係る内部統制の開示すべき重要な不備』および監査意見不表明の開示も出ており、27年3月期予想は未定。夜間PTSは485.2円(17:55)で終値比+5.48%。売買代金1.6億円と極端に薄く、翌朝は寄りで値がつくのが遅れるリスクがある。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=3856"
              },
              {
                "label": "株探 材料",
                "url": "https://kabutan.jp/stock/news?code=3856&b=n202608190620"
              }
            ]
          },
          {
            "code": "3976",
            "name": "シャノン",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "8/17の今期利益予想の上方修正を手掛かりに続伸し、ストップ高で引けた(当日の新規材料はなし)。",
            "detail": "終値714円(+16.29%)でストップ高引け。15:09に高値714円(ストップ高)を付けそのまま大引けまで維持した。出来高35万6,300株、売買代金2.43億円、VWAP681.9円で、安値は609円(09:01)と寄り後にいったん下押ししてからの急伸。8/19付の個別材料ニュースは出ておらず、直接の手掛かりは8/17発表の『不採算事業整理や販管費適正化による26年12月期利益予想の上方修正』で、そこからの継続人気とみられる。夜間PTSは730.1円(17:45)で終値比+2.25%。売買代金2.4億円で流動性は薄い。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=3976"
              },
              {
                "label": "株探 材料(8/17上方修正)",
                "url": "https://kabutan.jp/stock/news?code=3976&b=n202608170504"
              }
            ]
          },
          {
            "code": "6822",
            "name": "大井電気",
            "tag": "ストップ高(一時)",
            "direction": "up",
            "headline": "発行済株式数13.08%を上限とする大規模自社株買い(筆頭株主・三菱電機の保有株取得)を好感し一時ストップ高。",
            "detail": "10:56に5,650円のストップ高(前日終値4,950円＋700円)を付けたが引けは5,240円(+5.86%)まで押し戻され、上ヒゲの長い形。出来高8万6,900株、売買代金4.69億円、VWAP5,391.3円で、始値5,200円・安値5,200円(09:06)。前日引け後に発行済株式数の13.08%=17万5,000株・約8.66億円を上限とする自己株取得を発表し、8/19にToSTNeT-3で買付委託を実施(同日10:00に取得結果・取得終了、11:05に主要株主かつ筆頭株主の異動=三菱電機の保有株取得に関する開示)。買付が同日で完了しているため需給インパクトの持続性は限定的。売買代金4.7億円で薄い。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=6822"
              },
              {
                "label": "株探 材料",
                "url": "https://kabutan.jp/stock/news?code=6822&b=n202608190360"
              }
            ]
          },
          {
            "code": "8995",
            "name": "誠建設工業",
            "tag": "ストップ安(一時)",
            "direction": "down",
            "headline": "副首都関連として連日ストップ高を演じた後の急反落で、一時ストップ安まで売られた。",
            "detail": "終値1,915円(-19.54%)で8/19の下落率トップ。始値2,180円→高値2,562円(09:32)→安値1,880円(14:44、ストップ安)と1日で36%超の値幅がある極端な回転相場で、引けは1,915円のため『一時ストップ安』。出来高52万4,900株、売買代金11.59億円、VWAP2,208.8円。8/18には『副首都関連銘柄として値幅取り狙いの資金流入が続く』としてS高買い気配となっていた銘柄で、8/19は新規の個別材料は確認できず需給主導の反動安。夜間PTSは2,040円(17:41)で終値比+6.53%と切り返しており、翌朝はギャップアップ後の振れが大きくなりやすい。",
            "sources": [
              {
                "label": "株探 株価",
                "url": "https://kabutan.jp/stock/?code=8995"
              },
              {
                "label": "株探 材料(8/18)",
                "url": "https://kabutan.jp/stock/news?code=8995&b=n202608180795"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "X話題",
            "direction": "down",
            "headline": "米サンディスク安の波及で-12.6%急落し、SNS上で最も言及量の多い銘柄になっている。",
            "detail": "@WANIWANI99『キオクシア株12%安』、@ryo____life『キオクシア -12.60%』など下落報告が大量。@ai_ka_bu225_ は『後場のキオクシアに踏み落とされ -28,620円』、@motimen_kabu は『半導体銘柄のデイトレやめた方がいい』と投稿し、デイトレ勢の損失報告が目立つ。@akutsu_poker『明日はS高だ！笑』など翌日の反発を期待する声もあるが根拠は示されていない。@ika_tun39 の『有名な億トレーダーがデイトレ参戦宣言を引け後に発表した』という投稿は当人の特定も一次情報も確認できず裏付けなし。『次のキオクシア』『株歴27年』型の勧誘投稿が多数寄生しており、言及量をそのまま注目度と読むのは危険。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(キオクシア 株)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%AD%E3%82%AA%E3%82%AF%E3%82%B7%E3%82%A2%20%E6%A0%AA"
              }
            ]
          },
          {
            "code": "6027",
            "name": "弁護士ドットコム",
            "tag": "X話題",
            "direction": "up",
            "headline": "ストップ高で週間+57%、SNS上で『今週の主役』として最も言及が集中している。",
            "detail": "8/19終値4,420円(+18.18%)で一時ストップ高。@1116Forest や @kabu_328 がS高銘柄リストの筆頭に挙げ、@shinji_0511・@raimu18282313 は明日の注目銘柄リストにも掲載している。語られている材料は8/12開示の決算(営業利益前年同期比37%増)、初の自社株買い、株主優待導入、米国でのAI弁護士サービス期待、および空売り買い戻し。ただし週間+57%の急騰後で、SNSの強気論は上昇後の追認である点に留意が必要。米AI事業への期待部分は具体的な開示の裏付けが取れておらず思惑の域。夜間PTSは終値比-2.71%と反落している。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(弁護士ドットコム 株)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E5%BC%81%E8%AD%B7%E5%A3%AB%E3%83%89%E3%83%83%E3%83%88%E3%82%B3%E3%83%A0%20%E6%A0%AA"
              }
            ]
          },
          {
            "code": "6327",
            "name": "北川精機",
            "tag": "X話題",
            "direction": "watch",
            "headline": "受注2.5倍でも保守的な業績予想開示で-15.88%の急落、翌日リバウンド期待の声が出ている。",
            "detail": "@ch_kabu が8/19の値下がり率ランキング2位(-15.88%)と報告、@fRiQZFgmPqFxeCo は『前日比-625円の3,310円と急落、短期過熱感からの手仕舞い売り』と分析。@kabutotyo1214 は『受注高・受注残高が前年同期比2.5倍、27年6月期売上高100億円(+51.3%)、営業利益12億円』、@kiokunir は『AI関連投資バブルで基板用プレス受注が過去10年最高の2.1倍』と強気だが、@xinhai4263 は『超保守的業績予想を開示したら大暴落』と指摘。@soulboy1177『明日からは頼むよ』など反発期待の投稿が複数あるが、これは含み損保有者のポジショントークの可能性が高い。52週高値9,480円に対し現値は36%水準。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(北川精機)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E5%8C%97%E5%B7%9D%E7%B2%BE%E6%A9%9F"
              }
            ]
          },
          {
            "code": "3905",
            "name": "データセクション",
            "tag": "X話題",
            "direction": "watch",
            "headline": "決算後の超高ボラ銘柄として、当日の値幅取り報告がXに大量投稿されている。",
            "detail": "@AIMarketLab365 が前場1,771円(+4.61%)の逆行高から後場1,657円(-2.13%)のマイナス引けへの失速を実況。@ruibug13m は1,699円で1,000株買い一時+10万円超から1,767円で全利確(+54,306円)、直後1,676円まで急落と報告、@ken_investorz も一時-17,300円と往復の激しさを伝える。決算後の値幅は1,602〜1,997円と報告されており日中のブレが極端。信用買残・売残とも膨らむ需給で、決算説明のTAIZA関連には懐疑的な意見も出ている。売買代金211.2億円と流動性は高い。『株を28年やってきたから月収1,000万円』型の煽り投稿が多数含まれ、注目度の見かけ上の高さには水増しがある。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(データセクション 株)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%87%E3%83%BC%E3%82%BF%E3%82%BB%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%20%E6%A0%AA"
              }
            ]
          },
          {
            "code": "4392",
            "name": "FIG",
            "tag": "X話題",
            "direction": "up",
            "headline": "5日連続高値更新の継続上昇銘柄として、複数のトレーダーアカウントが取り上げている。",
            "detail": "@kabushirabekbp(カブしらべ)が『急騰レポート』で株価1,403円(+5.89%)・5日連続高と報告、@nocub_noturnip は8/19の陽線上位に+10.91%で掲載。@tokyosoken(東京総合研究所)は『IoT・決済・AI半導体検査装置』企業として上期営業利益50%増益を好感と紹介。@raimu18282313 の明日の注目銘柄リストにも1,403円で掲載。ただし『テンバガー狙いの日本株5選』『動く人はもう動いている』など煽り色の強い投稿も多く、フィジカルAI/ドローン関連という位置づけは思惑先行の面がある。日経平均-3.16%の日に+5.89%の逆行高で売買代金164.1億円と流動性は高い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(FIG 4392)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=FIG%204392"
              }
            ]
          },
          {
            "code": "335A",
            "name": "ミライロ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "日経-3.16%の下げ相場で値上がり率1位のストップ高、逆行高としてXで拡散している。",
            "detail": "@newj_market が『8月19日値上がり率1位 ミライロ【335A】終値408円/+23.64%』と報告、@kabu_ranking_55 のS高ランキング筆頭、@081Mat・@DBuncyou も逆行高として言及。@kkkno311 はデジタル障害者手帳『ミライロID』提供企業と紹介。@yakko_tosi は塩漬け株がS高になったと投稿。急騰材料は掲示板では『システム連携の発表』と語られており、これは8/17のヤマト運輸との連携で裏付けが取れている。ただし @puin0415『テンバガー狙いの日本株7選』など銘柄羅列型の煽りアカウントによる言及も混在。夜間PTSは-3.43%と反落しており、SNSの盛り上がりと夜間の値動きが逆方向。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(ミライロ 株)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%9F%E3%83%A9%E3%82%A4%E3%83%AD%20%E6%A0%AA"
              }
            ]
          },
          {
            "code": "3856",
            "name": "Abalance",
            "tag": "X話題",
            "direction": "up",
            "headline": "東証スタンダードの値下がり優勢地合いのなかストップ高となり、S高リストで名前が挙がっている。",
            "detail": "@kabu_328 が8/19のS高5銘柄として『Abalance +21.05%』を掲載、@1116Forest も『弁護士ドットコム(6027)・AbalanceがS高』と投稿。株探の市況記事も東証スタンダード大引けで同社のS高に触れており株価の事実は確認済み。X上では急騰の材料への具体的な言及が見当たらなかったが、実際には12:30の26年3月期決算(最終利益77億2,200万円)開示が引き金で、同時に内部統制の重要な不備・監査意見不表明も開示されている。言及量は弁護士ドットコムやミライロに比べ明確に少なく、S高ランキング経由での名前露出が主体。売買代金1.6億円と極薄。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(S高)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              },
              {
                "label": "株探 東証スタンダード(大引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608190848"
              }
            ]
          },
          {
            "code": "3329",
            "name": "東和フードサービス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "『大規模な自社株買い』を材料に翌日のストップ高を期待する投稿が出ているが、開示の裏付けは取れていない。",
            "detail": "@xebaf845 が『3329 東和フードサービス 大規模な自社株買いを好感 明日はS高行くのかい？』と投稿。ただしこの自社株買い開示は株探・検索での確認が取れておらず裏付けなし、規模も不明。実際の8/19の株価は終値2,120円で前日比0.00%と全く動いておらず、『好感』にあたる値動きは確認できない。売買代金も0.1億円と極端に薄く、板がほぼ立っていない銘柄。言及者は現時点でこの1アカウントのみで話題としても小さく、一次情報(適時開示)での確認が取れるまでは材料として扱えない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索(東和フードサービス)",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%9D%B1%E5%92%8C%E3%83%95%E3%83%BC%E3%83%89%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9"
              }
            ]
          }
        ]
      }
    ],
    "results": {
      "note": "8/20は5プラン中、30分判定で4勝0敗1分、大引け判定で5勝0敗と全プランが方向を外さない日となった。前提とした『指数はギャップアップで戻るが半導体は戻り切らない』という見立てのうち、実際には日経平均の大幅反発とともにキオクシア(+4.85%)・古河電工(+2.47%)の売られ過ぎ銘柄が素直に買い戻され、リバウンド狙いの3本すべてが機能した。個別悪材料のさくらインターネットは-5.36%のギャップダウン後も戻らず戻り売りシナリオが通り、急騰後の弁護士ドットコムも寄り後に-5%超まで急落して見送り判断が正解だった。共通していたのは『寄り付きに飛びつかず寄り後の押し目・戻りを確認する』という入り方の指示で、古河電工は9:10の安値3,680円、キオクシアは寄り値付近の50,000円、北川精機は10:34の3,310円といずれも寄り後にいったん押してから上昇しており、寄り成行だけでは取りにくい形だった点は再現性を見るうえで留意したい。",
      "items": [
        {
          "rank": 1,
          "code": "3778",
          "name": "さくらインターネット",
          "side": "sell",
          "open": "3,705",
          "p30": "3,540",
          "close": "3,570",
          "gap": "-5.36%",
          "oc30": -4.45,
          "verdict30": "win",
          "oc": -3.64,
          "verdict": "win",
          "note": "不正アクセス第二報を嫌気して-5.36%のギャップダウンで寄り、高値3,715円は寄り直後(9:06)に付けたのみで以降は戻りらしい戻りがなく、9:30時点-4.45%・安値3,500円(12:30)・大引け-3.64%と戻り売りシナリオ通りの一日だった。"
        },
        {
          "rank": 2,
          "code": "5801",
          "name": "古河電気工業",
          "side": "buy",
          "open": "3,771",
          "p30": "3,855",
          "close": "3,864",
          "gap": "+0.03%",
          "oc30": 2.23,
          "verdict30": "win",
          "oc": 2.47,
          "verdict": "win",
          "note": "前日終値とほぼ同値で寄った後、9:10に安値3,680円まで押してから切り返すという『寄り安からの切り返し』の想定通りの形になり、9:15-9:20で3,845円まで急伸、13:29高値3,911円・大引け+2.47%と自律反発シナリオが機能した。"
        },
        {
          "rank": 3,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "buy",
          "open": "50,500",
          "p30": "51,600",
          "close": "52,950",
          "gap": "+1.10%",
          "oc30": 2.18,
          "verdict30": "win",
          "oc": 4.85,
          "verdict": "win",
          "note": "PTS水準(5万2,000円台)より低い+1.10%のギャップアップで寄り、寄り値付近の5万円を安値に切り返して9:30に+2.18%、14:02の高値5万3,980円まで一段高となり大引け+4.85%。『寄り付きで追いかけず押し目を待つ』指示が寄り直後の安値5万円で機能した。"
        },
        {
          "rank": 4,
          "code": "6327",
          "name": "北川精機",
          "side": "buy",
          "open": "3,385",
          "p30": "3,400",
          "close": "3,470",
          "gap": "+2.27%",
          "oc30": 0.44,
          "verdict30": "flat",
          "oc": 2.51,
          "verdict": "win",
          "note": "PTSの+6%には届かない+2.27%で寄り、前場は10:34に前日終値ちょうどの3,310円まで押して9:30時点は+0.44%と判定不能だったが、後場に買い直されて14:47高値3,510円・大引け+2.51%。想定した『高寄り後の押し目待ち』は正しかったものの、戻りが出たのが後場で30分では取れない形だった。"
        },
        {
          "rank": 5,
          "code": "6027",
          "name": "弁護士ドットコム",
          "side": "avoid",
          "open": "4,400",
          "p30": "4,330",
          "close": "4,320",
          "gap": "-0.45%",
          "oc30": -1.59,
          "verdict30": "win",
          "oc": -1.82,
          "verdict": "win",
          "note": "前日終値をやや下回って寄った後、9:35に安値4,155円(寄り値比-5.6%)まで急落し、寄り付きからの新規を見送る判断が正解だった。12:32に高値4,535円まで戻す場面はあったが大引けは-1.82%と、急騰後の高値圏を追いかけない前提が保たれた。"
        }
      ]
    }
  },
  {
    "date": "2026-08-18",
    "targetDate": "2026-08-19",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8/18(火)の東京市場は日経平均が前日比1,759円52銭安(-2.54%)の6万7,460円73銭と6営業日ぶりに大幅反落した。前日まで5営業日で3,600円以上上昇した反動に加え、新発10年債利回りが一時2.945%と1996年9月以来約30年ぶりの高水準に上昇したことが値がさハイテクの重荷となり、アドバンテスト(-463円)と東京エレクトロン(-373円)の2銘柄だけで指数を約836円押し下げた。ただしプライムの値上がり46.4%に対し値下がり50.3%とほぼ拮抗しており、TOPIXは4,140.22(-1.05%)と下げが限定的で、実態は「指数安・中身は二極化」。中東情勢を背景とした原油高(WTI 84.50ドル、+2.6%)で海運(+3.64%)・鉱業(+3.20%)・石油石炭(+2.13%)・鉄鋼(+2.12%)が買われ、医薬品(+1.47%)などディフェンシブにも資金が向かった。売られたのは電気機器(-3.72%)を筆頭にAI・半導体と電子部品で、太陽誘電が-11.54%、村田製作所が-9.58%、キオクシアが-7.58%と総崩れ。前日の米国市場ではSOX指数が+1.64%と堅調だったため、東京の半導体売りは米株要因ではなく国内金利要因であることが鮮明だった。プライム売買代金は10兆1,564億円と商いは活況。 【朝7:00更新】8/18の米国市場はダウ53,343.40ドル(-0.22%)、ナスダック26,289.71(-1.33%)、S&P500 7,691.76(-0.69%)と続落し、なかでもSOX指数が-4.98%と急落した。前日夕方の収集時点では「SOX +1.64%と堅調＝東京の半導体売りは国内金利要因」という整理だったが、その前提は一夜で崩れ、米半導体自体が売られる展開に変わった。これを受けて日経225先物の夜間取引は66,060円(前日比-1,480円)で終了し、現物終値比では-1,400円超のギャップダウンを示唆している。8/18の東京市場の下げ(-2.54%)に続く2日連続の大幅安スタートが濃厚な地合いとなった。",
      "points": [
        {
          "label": "日経平均",
          "value": "67,460.73円 (-1,759.52 / -2.54%) 6営業日ぶり大幅反落",
          "note": "始値68,847.35円(9:00)→高値69,093.20円(9:40)→安値67,368.96円(15:07)と安値引けに近い。出来高22億1,462万株。マイナス寄与度上位はアドバンテスト-463.41円、東エレク-373.10円、ファストリ-145.62円、キオクシアHD-110.05円、村田製-63.88円。プラス寄与はKDDI+8.25円、三菱商事+6.94円、武田+6.34円。25日線からの上方カイリ率は前日の5.03%から縮小した"
        },
        {
          "label": "TOPIX",
          "value": "4,140.22pt (-43.89 / -1.05%)",
          "note": "前日まで8連騰で史上最高値を連日更新していたが反落。日経平均(-2.54%)より下げが小さくNT倍率は低下し、値がさハイテク主導の下げであることを示す"
        },
        {
          "label": "グロース250",
          "value": "758.19pt (-5.27 / -0.69%)",
          "note": "3日ぶり反落。売買代金1,694億円。値下がり371・値上がり185・変わらず39。午前は買い優勢だったが国内金利上昇でバリュエーション面の逆風となり午後マイナス圏に沈んだ"
        },
        {
          "label": "プライム売買代金",
          "value": "10兆1,564億円",
          "note": "売買高22億1,462万株。値上がり46.4%・値下がり50.3%とほぼ拮抗で、指数の急落ほど中身は悪くない典型的な二極化相場。前日の9兆円割れから商いは回復"
        },
        {
          "label": "NYダウ(前日)",
          "value": "53,343.40ドル (-116.38 / -0.22%) 3日続落",
          "note": "8/18の米国市場の確定値。米7月輸入物価指数が予想外のマイナス、7月住宅着工件数・中古住宅販売成約指数もいずれも予想を下回り、下げ幅は限定的ながら3日続落。アップル(+1.45%)やウォルマート(+0.76%)が支えた一方、メタが未成年保護訴訟の冒頭陳述開始で-4.44%、キャタピラーが-4.62%と下落"
        },
        {
          "label": "ナスダック(前日)",
          "value": "26,289.71 (-355.20 / -1.33%)",
          "note": "8/18の確定値。半導体・AI関連の売りが集中して大幅安。世界的な長期金利上昇と、ハイパースケーラーのAI投資に絡む巨額社債発行による需給悪化懸念が重荷となった"
        },
        {
          "label": "S&P500(前日)",
          "value": "7,691.76 (-53.30 / -0.69%)",
          "note": "8/18の確定値。セクター別では医薬品・エネルギーが上昇する一方、半導体・同製造装置が最も下落した"
        },
        {
          "label": "SOX指数(前日)",
          "value": "11,992.46 (-628.54 / -4.98%)",
          "note": "★朝更新で最重要の変化。8/17の+1.64%から一転して5%近い急落。マイクロン943.30ドル(-6.77%)、インテル96.06ドル(-7.18%)、サンディスク1,645.19ドル(-7.93%)とNAND・メモリ関連が総崩れ。光通信のファブリネットもデータコム部門の売上未達で-19.38%。前日夕方の収集時点で想定していた「SOX堅調→東京の半導体に自律反発の芽」という前提は完全に消えた"
        },
        {
          "label": "CME日経先物・夜間",
          "value": "66,060円 (前日比-1,480円 / -2.19%) 現物終値比-1,400.73円",
          "note": "★朝更新の最重要ポイント。8/19 6:00に大阪取引所の日経225先物9月限が夜間取引を66,060円で終了(大阪日中終値67,540円から-1,480円)。日経平均現物終値67,460.73円に対しては-1,400.73円で、約-2.1%のギャップダウン示唆。CMEは日本時間5:25に66,215円、6:30時点で66,070円。TOPIX先物も4,088ptと現物終値比-52.22pt。株探/フィスコの確定「大取終値比」記事は7:00時点で未配信のため取引時間中のスナップショット値"
        },
        {
          "label": "ドル円",
          "value": "159.58〜159.63円 (前日終値159.71円から-0.13円)",
          "note": "8/19 7:00時点。NY市場では159円72銭から159円43銭まで下落して引けた。米7月輸入物価指数の予想外のマイナスなど指標下振れで米長期金利が低下しドル売り優勢。節目160円をにらんだ為替介入警戒も指摘されている"
        },
        {
          "label": "10年債利回り",
          "value": "日本 一時2.945%(30年ぶり高水準) / 米国 4.7056%",
          "note": "米30年債は一時2007年以来の高水準5.283%、独10年債3.259%(約15年ぶり)、仏10年債も2008年以来と、金利上昇は世界的に広がっている。ただし米10年債はNY時間に指標下振れを受けて低下に転じ4.70%台で引けた"
        },
        {
          "label": "原油(WTI)",
          "value": "84.14ドル (+0.40 / +0.48%) 一時85.01ドル",
          "note": "8/18のNY終値(10月限)。トランプ大統領が「イランとの協議や対話は行われておらず予定もない」と投稿して強硬姿勢を維持、17日に期限を迎えた停戦覚書は延長されず。イラン議会議長はホルムズ海峡の再開に否定的で、レバノンでも新たな戦闘。海運・資源への資金シフトの前提は朝時点でも維持されている"
        }
      ],
      "outlook": "【朝7:00時点】8/19(水)は、日経225先物の夜間取引が66,060円(現物終値比-1,400円超)で終了しており、寄り付きから2%前後のギャップダウンで始まる公算が大きい。前日夕方の想定「SOX堅調で半導体に自律反発の芽」は米SOX指数-4.98%の急落で完全に消え、キオクシア・東京エレクトロン・アドバンテストなど値がさ半導体が指数をさらに押し下げる構図になりやすい。マイクロン-6.77%、サンディスク-7.93%とNAND・メモリが特に売られた点は、8/18に売買代金トップだったキオクシア(285A)に直結する。一方で下げの背景は依然として世界的な長期金利上昇(米30年債は一時2007年以来の高水準、日本10年債は30年ぶりの2.945%)であり、原油高(WTI 84.14ドル、トランプ大統領がイランとの協議を否定)も続いているため、海運・資源・石油関連への資金シフトと銀行・保険への金利メリット買いという8/18の物色構造自体は維持されやすい。指数が大きく下げるぶん、逆行高銘柄の選別はより厳しくなる点に注意したい。ドル円は159.6円前後と落ち着いているが、160円の節目では為替介入警戒が意識される。寄り前8:50に6月コア機械受注(市場予想+7.8%、前回-12.4%)、10:10に日銀の国債買い入れオペ、16:15に7月訪日外国人客数。海外は15:00に英7月CPI、18:00にユーロ圏7月CPI、米20年債入札。最大の関心は20日未明のFOMC議事要旨で、それを前にポジションを傾けにくい面も残る。",
      "sources": [
        {
          "label": "株探 - 明日の株式相場に向けて＝ＡＩ・半導体一極集中が発するＳＯＳシグナル(8/18)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608181041"
        },
        {
          "label": "株探 - 日経平均は大幅反落、金利高が重しとなり67500円割れ／相場概況(8/18)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608180918"
        },
        {
          "label": "株探 - 本日の【業種】騰落ランキング(8月18日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608180850"
        },
        {
          "label": "日本経済新聞 - 日経平均株価、6日ぶり反落 終値1759円安の6万7460円",
          "url": "https://www.nikkei.com/article/DGXZQOFL180G70Y6A810C2000000/"
        },
        {
          "label": "日本経済新聞 - 長期金利上昇、一時2.945% 財政懸念や日銀利上げ観測で",
          "url": "https://www.nikkei.com/article/DGXZQOUB1747W0X10C26A8000000/"
        },
        {
          "label": "財経新聞 - 日経平均寄与度ランキング(大引け)",
          "url": "https://www.zaikei.co.jp/article/20260818/866374.html"
        },
        {
          "label": "株探(米国株) - SOX指数(フィラデルフィア半導体株指数)",
          "url": "https://us.kabutan.jp/indexes/%5ESOX"
        }
      ]
    },
    "themes": [
      "海運(業種上昇率トップ+3.64%・中東地政学リスクと海上運賃上昇)",
      "資源・エネルギー(鉱業+3.20%、石油石炭+2.13%、WTI 84.50ドル)",
      "鉄鋼(+2.12%・AI一極集中からの資金シフト先)",
      "銀行・金融(長期金利2.945%と30年ぶり高水準)",
      "医薬品・ディフェンシブ(+1.47%)",
      "データセンター／AIクラウド(さくらインターネットが逆行高)",
      "国産生成AI・国策AI",
      "フィジカルAI・ロボット／ドローン(FIG)",
      "副首都構想・大阪関連(誠建設が3連続S高)",
      "IPO・上場承認関連(Skyfall上場承認でAmazia・and factory)",
      "株主優待再開・新設(ハイパーがS高)",
      "【売られた】AI・半導体(電気機器-3.72%で下落トップ)",
      "【売られた】電子部品・MLCC(太陽誘電-11.54%、村田製-9.58%)",
      "【売られた】非鉄金属・電線(-2.11%、フジクラ-2.90%)"
    ],
    "prices": {
      "1605": {
        "close": "3,900",
        "change": "+3.31%",
        "turnover": "179.5億円"
      },
      "2221": {
        "close": "3,060",
        "change": "-0.49%",
        "turnover": "0.1億円"
      },
      "2735": {
        "close": "685",
        "change": "+0.15%",
        "turnover": "0.2億円"
      },
      "2962": {
        "close": "1,659",
        "change": "+22.08%",
        "turnover": "2.9億円"
      },
      "3054": {
        "close": "321",
        "change": "+33.20%",
        "turnover": "3.9億円"
      },
      "3103": {
        "close": "1,513",
        "change": "-9.13%",
        "turnover": "346.2億円"
      },
      "3174": {
        "close": "402",
        "change": "-0.25%",
        "turnover": "0.1億円"
      },
      "3695": {
        "close": "1,431",
        "change": "-1.45%",
        "turnover": "0.4億円"
      },
      "3778": {
        "close": "4,300",
        "change": "+13.16%",
        "turnover": "207.8億円"
      },
      "4392": {
        "close": "1,325",
        "change": "+7.72%",
        "turnover": "273.9億円"
      },
      "4424": {
        "close": "369",
        "change": "+14.95%",
        "turnover": "8.5億円"
      },
      "4681": {
        "close": "1,814.0",
        "change": "0.00%",
        "turnover": "7.4億円"
      },
      "5401": {
        "close": "693.6",
        "change": "+3.52%",
        "turnover": "302.5億円"
      },
      "5803": {
        "close": "5,902",
        "change": "-2.90%",
        "turnover": "4,651.5億円"
      },
      "5816": {
        "close": "1,630",
        "change": "-1.03%",
        "turnover": "0.2億円"
      },
      "6327": {
        "close": "3,935",
        "change": "-1.25%",
        "turnover": "63.7億円"
      },
      "6822": {
        "close": "4,950",
        "change": "+3.13%",
        "turnover": "0.3億円"
      },
      "6976": {
        "close": "9,991",
        "change": "-11.54%",
        "turnover": "2,571.8億円"
      },
      "6981": {
        "close": "7,496",
        "change": "-9.58%",
        "turnover": "2,496.9億円"
      },
      "7035": {
        "close": "292",
        "change": "+12.74%",
        "turnover": "10.9億円"
      },
      "7532": {
        "close": "915.5",
        "change": "+0.70%",
        "turnover": "145.5億円"
      },
      "8995": {
        "close": "2,380",
        "change": "+20.20%",
        "turnover": "0.6億円"
      },
      "9101": {
        "close": "6,784",
        "change": "+4.53%",
        "turnover": "322.4億円"
      },
      "9104": {
        "close": "6,881",
        "change": "+3.80%",
        "turnover": "348.7億円"
      },
      "150A": {
        "close": "764",
        "change": "+15.06%",
        "turnover": "12.8億円"
      },
      "285A": {
        "close": "57,150",
        "change": "-7.58%",
        "turnover": "31,707.5億円"
      }
    },
    "plans": {
      "note": "8/19は「金利上昇で崩れたAI・半導体をどこまで戻すか」と「原油高で資金が向かった資源・海運が続くか」の綱引きになりやすい。前日のSOX指数が+1.64%と堅調だった一方で東京の半導体が逆行安した経緯から、朝方は自律反発が入っても続かないケースを想定しておきたい。プランは事実材料(決算・開示)が明確でPTSの裏付けがある銘柄を上位に置き、需給・思惑主導のものは下位または見送りとした。寄り前に6月機械受注、20日未明にFOMC議事要旨を控え、大きくポジションを傾けにくい日でもある。 【朝7:00更新】米SOX指数が-4.98%と急落し、日経225先物の夜間取引は現物終値比-1,400円超の66,060円で終了した。夕方時点の「SOX堅調で半導体に自律反発の芽が残る」という前提は崩れており、2%前後のギャップダウンで始まる全面安のなかでのプランとして読み替えてほしい。売り方向の2銘柄(パンパシHD・北川精機)はPTSも夕方より水準を切り下げており根拠が強まった一方、買い方向のさくらインターネットはAI関連の地合い悪化でスコアを55→38へ大きく引き下げ、日本郵船も60→52へ下げた。キオクシアは自律反発の芽が消えたが値幅の荒さは変わらないため見送り継続。全面安の初動は逆行高銘柄も換金売りの対象になりやすく、寄り直後の飛び付きは総じて避けたい場面。",
      "items": [
        {
          "rank": 1,
          "code": "7532",
          "name": "パン・パシフィック・インターナショナルHD",
          "side": "sell",
          "stance": "減益ガイダンスの失望売り・戻り売り目線",
          "confidence": "中",
          "confidenceScore": 68,
          "basis": "本決算で27年6月期が1.2%減益ガイダンス × PTS 875.9円(終値比-4.3%) × 売買代金145.5億円で流動性十分 ／【朝更新】深夜0:53のPTSも870円(終値比-4.97%)と下げ位置を維持し、17:30時点のジャパンネクスト板では日経平均構成銘柄のPTS値下がり率1位。単発の気配ではなく一貫した売り優勢",
          "scenario": "15:30発表の26年6月期決算は連結経常が前の期比12.0%増の1,775億円と着地したものの、27年6月期は1.2%減の1,753億円と減益見通しで、増配(9.5円→10円)を打ち出しても夜間PTSは875.9円と終値915.5円に対し-4.3%で推移している。時価総額2.9兆円の主力株が明確な減益ガイダンスを出した形で、寄り付きはギャップダウンから始まり戻りを売られる展開が基本シナリオ。ディフェンシブ内需として資金の逃避先になりやすい局面ではあるが、材料が数字で確定している分、値動きの根拠は他の候補より明確。 【朝7:00更新】夜間PTSは深夜0:53時点でも870円(-4.97%)と、夕方時点の875.9円(-4.3%)からさらに水準を切り下げた。加えて日経先物が現物比-1,400円のギャップダウン示唆となったため、地合いの面でも売り方向に追い風が吹く形。ただし全面安のなかでは内需ディフェンシブが相対的な逃避先になりやすく、指数につれた寄り安からの切り返しには注意したい。",
          "entry": "PTS水準(875円前後)並みかそれ以上のギャップダウンで寄ったあと、寄り値を上回れないことを確認してから戻り売りを検討する。寄り付き直後の飛び付きは避け、9:30頃までの高値が切り下がる形を待つのが目安。",
          "invalidation": "寄り値を明確に上回って推移し、900円台を回復してくる場合は失望売りが浅かったと判断してシナリオ無効。前日終値915.5円を回復した時点で完全に撤退。",
          "risk": "金利上昇とAI・半導体売りの局面では内需ディフェンシブが資金の逃避先として買われやすく、減益ガイダンスでも下げ渋る可能性がある。増配と自己資本の厚さを評価した押し目買いが入ると、寄り安からの切り返しで踏み上げられるリスクがある。 【朝更新】市場全体が-2%のギャップダウンで始まるため、指数がリバウンドする局面では売られ過ぎの内需株から先に買い戻される可能性がある。個別材料の減益ガイダンスと地合い要因の下げが混ざる分、値動きの解釈が難しくなる点にも留意。"
        },
        {
          "rank": 2,
          "code": "6327",
          "name": "北川精機",
          "side": "sell",
          "stance": "好決算だが織り込み済み・出尽くしの戻り売り",
          "confidence": "中",
          "confidenceScore": 56,
          "basis": "26年6月期経常+72.1%・2期連続最高益・増配という好決算 × にもかかわらずPTS 3,770円(終値比-4.2%) × 決算前1週間で+23%先行 × 売買代金63.7億円 ／【朝更新】深夜23:56のPTSは3,700円(終値比-5.97%)と夕方の-4.2%からさらに下落。全面安地合いも重なる",
          "scenario": "15:35発表の決算は26年6月期の連結経常が前の期比72.1%増の10.3億円、27年6月期も14.5%増の11.8億円と2期連続の過去最高益見通しで、配当も20円→23円→25円と増配が続く良好な内容。にもかかわらず夜間PTSは3,770円と終値3,935円に対し-4.2%で推移しており、決算前の1週間で+23%上昇していた分の出尽くし売りが出る展開が基本シナリオ。当日も高値4,110円から安値3,700円まで売られており、上値の重さは既にザラ場でも確認できている。 【朝7:00更新】夜間PTSは23:56時点で3,700円(終値比-5.97%)と、夕方の3,770円(-4.2%)からさらに水準を切り下げており、当日の安値3,700円と同値まで売られている。日経先物の大幅安と合わせ、出尽くし売りのシナリオは夕方時点より裏付けが強まった。",
          "entry": "PTS水準前後のギャップダウンで寄ったあと、戻りが前日終値3,935円に届かないことを確認してから戻り売りを検討する。寄り直後に急落した場合は追わず、戻りを待つ形が目安。",
          "invalidation": "寄り安から切り返して前日終値3,935円を回復した場合はシナリオ無効。当日高値4,110円に接近する動きが出れば完全撤退。",
          "risk": "業績内容そのものは2期連続最高益・3期連続増収と明確に良好で、PER39.7倍という水準を許容する押し目買いが入れば下値は限定的になる可能性がある。売買代金63.7億円は基準は満たすものの上位2銘柄より薄く、寄りの値付きと値幅の荒さには注意が必要。投資単位引下げの検討開示も流動性向上材料として言及されている。 【朝更新】売買代金63.7億円と上位銘柄より薄いため、全面安のギャップダウン局面では寄りの値付きが遅れたり、寄り後の値幅が想定以上に荒くなる可能性がある。"
        },
        {
          "rank": 3,
          "code": "9101",
          "name": "日本郵船",
          "side": "buy",
          "stance": "原油高・地政学リスクの資金シフト継続を押し目で",
          "confidence": "中",
          "confidenceScore": 52,
          "basis": "海運が業種上昇率トップ+3.64% × WTI 84.50ドル(+2.6%)と原油高 × 売買代金322.4億円 × 地合い(AI売り→資源・海運へのシフト)と整合 ／【朝更新】PTS 6,850円(終値比+0.97%)と夜間も逆行高を維持。ただし日経先物は現物比-1,400円の全面安示唆",
          "scenario": "中東情勢を背景とした原油高と海上運賃上昇の思惑で海運が業種別上昇率トップとなり、日本郵船は+4.53%の6,784円と高値引けに近い形で終えた。AI・半導体から資源・海運へという資金シフトは金利上昇が続く限り継続しやすく、翌朝も資源関連が受け皿になる展開が基本シナリオ。ただし既に当日+4.5%上昇しており、寄り付きから追いかけるのではなく寄り安・押し目を待つ形が前提となる。 【朝7:00更新】夜間PTSは23:57時点で6,850円(+0.97%)と全面安のなかでも逆行高を維持しており、資金シフトの前提は崩れていない。原油もWTI 84.14ドルと続伸し、トランプ大統領がイランとの協議を否定して停戦覚書の延長も拒否したことで地政学プレミアムは残っている。ただし日経先物が現物比-1,400円のギャップダウン示唆となったため、指数連動の売りで海運も寄り安から始まる可能性が高く、「押し目を待つ」という前提はより重要になった。",
          "entry": "寄り付きで前日終値近辺かそれ以下に押す場面を待って検討する。原油(WTI)が夜間に85ドル台を維持しているかを寄り前に確認し、原油が反落している場合は見送る。寄りから大きくギャップアップした場合は追わない。 【朝更新】指数が-2%前後で寄る想定のため、寄り値がPTS水準(6,850円)より大きく下に振れる可能性がある。寄り直後の飛び付きは避け、指数が下げ止まったのを確認してから逆行高が維持されているかで判断するのが目安。",
          "invalidation": "前日の始値6,501円を下回った時点でシナリオ無効。原油が夜間に大きく反落した場合や、中東情勢の緊張緩和が伝わった場合は寄り前の時点で見送る。",
          "risk": "材料が地政学と原油という外部要因のため、一報で前提が崩れやすい。和平協議の進展や原油の反落があれば海運は真っ先に利益確定売りに転じる。既に+4.5%上昇した後で寄り天になるリスクもあり、指数がリバウンドする展開では逆に資金が半導体に戻って海運が置いていかれる可能性もある。 【朝更新】全面安の初動では逆行高銘柄も換金売りの対象になりやすく、前日+4.53%の上昇分が利益確定の原資として狙われるリスクがある。"
        },
        {
          "rank": 4,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "avoid",
          "stance": "値幅とボラティリティが過大で寄り付きは見送り",
          "confidence": "低",
          "confidenceScore": 40,
          "basis": "売買代金3兆1,707億円で市場最大・約定回数222,574回で全市場トップ × 日中値幅6,720円(約11%) × 個別材料ではなく金利要因の巻き戻し ／【朝更新】SOX指数-4.98%、マイクロン-6.77%・サンディスク-7.93%とNAND関連が総崩れ。PTSも53,798円(-5.87%)",
          "scenario": "高値63,350円(9:11)から安値56,630円(12:34)まで日中値幅6,720円(約11%)と極端に荒く、終値は-7.58%の57,150円。個別の悪材料ではなく、米30年債5.3%・日本10年債2.945%という金利上昇を背景としたAI・半導体一極集中相場の反動によるもので、方向感は翌日の金利と指数次第。前日のSOX指数が+1.64%と堅調だったため自律反発の芽はあるが、金利が落ち着かない限り戻りも売られやすく、寄り付き時点では方向を決め打ちしない見送りが基本スタンス。 【朝7:00更新】夕方時点で残していた「前日のSOX +1.64%を背景とした自律反発の芽」は、8/18の米国市場でSOX指数が-4.98%と急落したことで消滅した。NAND競合のサンディスクが-7.93%、マイクロンが-6.77%と直接の比較対象が総崩れとなり、夜間PTSも03:58時点で53,798円(終値比-5.87%)と下落が継続。SKハイニックスが4-6月期に営業益6.6倍の過去最高を発表した点も、業績の強さと増産によるNAND需給悪化懸念の両面材料となる。方向は下向きに傾いたものの、2日で-13%超という値幅の荒さは変わらず、寄り付き時点で方向を決め打ちしない見送りスタンスは維持する。",
          "entry": "寄り付きでの新規建ては見送る。参加する場合でも寄りから30分程度は方向が定まるのを待ち、前日安値56,630円と前日終値57,150円のどちらを起点に動くかを確認してからにとどめる。",
          "invalidation": "見送り判断のため無効化ラインは設定しない。前日高値63,350円を回復するような明確な反発局面になれば、見送り判断自体が機会損失だったと評価する。",
          "risk": "1銘柄で市場全体の売買代金の大きな部分を占めるため、指数のボラティリティ源そのものになっている。値幅が大きいぶん想定と逆に動いた場合の損失も大きく、寄り付きの気配だけで判断すると振り回されやすい。逆に見送ることで大きな値幅を取り逃す可能性も相応にある(8/18は9:30時点+1.52%・大引け-6.31%と、時間帯で評価が真逆になった)。 【朝更新】売られ過ぎからのリバウンドと、米半導体安に連れた続落のどちらも大きな値幅を伴いうる状況で、寄り付きの気配だけで判断する難易度は夕方時点よりむしろ上がっている。"
        },
        {
          "rank": 5,
          "code": "3778",
          "name": "さくらインターネット",
          "side": "buy",
          "stance": "AI関連の全面安で前提が悪化・寄りは見極め優先",
          "confidence": "低",
          "confidenceScore": 38,
          "basis": "NICT・PFNとの国産生成AI共同開発で基本合意(報道ベースの事実) × 日経-2.54%の日に+13.16%の逆行高 × SNS言及最多クラス × 売買代金207.8億円 ／【朝更新】SOX -4.98%でAI・データセンター関連の地合いが悪化、PTSも4,225円(終値比-1.74%)。日経先物は現物比-1,400円",
          "scenario": "情報通信研究機構(NICT)がプリファード・ネットワークスおよび同社と国産生成AIの共同開発で基本合意したと発表し、一時ストップ高。終値4,300円は高値4,350円(14:44)に近い水準で、日経平均が-2.54%の日に+13.16%と明確な逆行高となった点は資金の入り方として強い。売買代金207.8億円と流動性も十分で、国策AI・データセンターというテーマが継続すれば翌朝も物色が残る展開が基本シナリオ。ただし夜間PTSは4,225円と終値比-1.7%で、続伸は織り込まれていない。 【朝7:00更新】8/18の米国市場でSOX指数が-4.98%と急落し、AI・データセンター関連の地合いは夕方時点の想定から明確に悪化した。夜間PTSも4,225円(終値比-1.74%)と続伸を織り込んでおらず、日経先物が現物比-1,400円のギャップダウン示唆となったことも重なり、前日+13.16%の逆行高を翌朝も維持できるかの不確実性は大きく高まった。加えて8/18引け後から19日朝までに同社発の適時開示・銘柄ニュースは確認できておらず、新たな裏付けも出ていない。買い方向のシナリオは維持するが、寄り値と4,300円の攻防を見極めてからでなければ根拠が薄いと判断してスコアを大きく引き下げた。",
          "entry": "【朝更新】寄り付きは見極めを優先する。指数が-2%前後で寄るなか、前日終値4,300円を維持して寄れるか、あるいはPTS水準(4,225円)を割り込んで寄るかで評価が分かれる。4,300円を維持したうえで最初の押し目を支えられることを確認できた場合に限り検討し、それ以外は見送る。",
          "invalidation": "PTS水準(4,225円前後)を下回って寄り、そのまま戻せない場合はシナリオ無効。4,200円割れで撤退。",
          "risk": "収益寄与額が開示されておらず、業績インパクトの部分は思惑にとどまる。AI・半導体関連全体が金利上昇で売られている地合いのなかでの逆行高であり、セクター全体の売りに巻き込まれれば急速に剥落する可能性がある。前日に+13%上昇した後の高値圏で、利益確定売りが出やすい位置でもある。 【朝更新】AI・半導体・データセンター関連が米国市場で総崩れとなったため、個別材料の強さに関係なくセクター全体の売りに巻き込まれるリスクが夕方時点より高い。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "7532",
            "name": "パン・パシフィック・インターナショナルHD",
            "tag": "決算",
            "direction": "down",
            "headline": "26年6月期は経常12.0%増益も、27年6月期は1.2%減益予想でPTSは4%超安",
            "detail": "15:30に26年6月期決算を発表。連結経常利益は前の期比12.0%増の1,775億円だったが、27年6月期は前期比1.2%減の1,753億円と減益見通し。4-6月期(4Q)単独の経常利益は前年同期比13.0%増の371億円、売上営業利益率は6.0%で横ばい。前期年間配当を8.5円→9.5円に増額、今期も0.5円増の10円へ増配。時価総額2.9兆円の主力株で、18日終値915.5円に対しPTSは875.9円(17:53、約-4.3%)と減益ガイダンスが嫌気されている。",
            "sources": [
              {
                "label": "株探ニュース(決算)",
                "url": "https://kabutan.jp/news/?b=k202608180003"
              },
              {
                "label": "株探 個別(PTS)",
                "url": "https://kabutan.jp/stock/?code=7532"
              }
            ]
          },
          {
            "code": "6327",
            "name": "北川精機",
            "tag": "好決算",
            "direction": "watch",
            "headline": "26年6月期経常72.1%増益・今期も14.5%増で2期連続最高益、増配だがPTSは4%超安",
            "detail": "15:35に決算発表。26年6月期の連結経常利益は前の期比72.1%増の10.3億円、27年6月期も前期比14.5%増の11.8億円と2期連続の過去最高益見通しで3期連続増収。前期年間配当を20円→23円(前の期12円)に増額し、今期は25円へ2円増配。4-6月期(4Q)経常は前年同期比56.4%増の2.8億円、売上営業利益率は7.1%→10.9%に大幅改善。ただし内容が良いにもかかわらず18日終値3,935円に対しPTSは3,770円(17:53、約-4.2%)と出尽くし売りの気配。決算前1週間で+23%上昇しておりPER39.7倍と既に高め。",
            "sources": [
              {
                "label": "株探ニュース(決算)",
                "url": "https://kabutan.jp/news/?b=k202608180006"
              },
              {
                "label": "株探 個別(PTS)",
                "url": "https://kabutan.jp/stock/?code=6327"
              }
            ]
          },
          {
            "code": "5816",
            "name": "オーナンバ",
            "tag": "訴訟",
            "direction": "down",
            "headline": "カネカから36億2941万円の損害賠償請求訴訟を提起され、PTSで9%超の急落",
            "detail": "カネカが住宅用太陽光発電システムの引込ケーブルのリコール(2024年9月6日開始)の原因は同社納入製品の不具合にあるとして、大阪地裁に損害賠償請求訴訟を提起。訴状送達日は8月18日、請求金額は36億2,941万3,997円で、カネカは訴状で「今後リコールの進捗とともに費用等が大幅に増加する」旨も記載。時価総額205億円に対し請求額が大きく、会社側は「業績への影響を見通すことは困難」としている。18日終値1,630円に対しPTSは1,475円(17:51、約-9.5%)。ただし当日の売買代金は0.2億円と板が極めて薄い。",
            "sources": [
              {
                "label": "適時開示PDF(訴訟の提起)",
                "url": "https://kabutan.jp/disclosures/pdf/20260818/140120260818522451/"
              },
              {
                "label": "株探 個別(PTS/時価総額)",
                "url": "https://kabutan.jp/stock/?code=5816"
              }
            ]
          },
          {
            "code": "2735",
            "name": "ワッツ",
            "tag": "上方修正",
            "direction": "up",
            "headline": "26年8月期最終利益を9億円→10億円に11.1%上方修正、配当も20円→23円に増額",
            "detail": "15:30に業績・配当修正を発表。26年8月期の連結最終利益を従来予想9億円→10億円(前期8.7億円)に11.1%上方修正し、増益率は3.4%増→14.9%増に拡大。修正理由は連結子会社Watts Peru S.A.C.の譲渡損失と法人税減少額、為替換算調整勘定の取り崩し益の見通しが立ったこと。年間配当は普通15円＋特別5円の20円予想を、特別配当8円に増やして合計23円に修正。18日終値685円に対しPTSは715円(17:49、約+4.4%)。売買代金0.2億円と流動性は乏しい。",
            "sources": [
              {
                "label": "株探ニュース(修正)",
                "url": "https://kabutan.jp/news/?b=k202608180005"
              },
              {
                "label": "株探 個別(PTS)",
                "url": "https://kabutan.jp/stock/?code=2735"
              }
            ]
          },
          {
            "code": "6822",
            "name": "大井電気",
            "tag": "自社株買い",
            "direction": "up",
            "headline": "発行済株式の13.08%・上限8億6625万円の自社株買いを決議、19日朝ToSTNeT-3で実施",
            "detail": "取締役会で自己株式取得を決議。取得上限175,000株は発行済株式総数(自己株式除く)の13.08%にあたり、取得価額の総額は上限8億6,625万円。8月18日終値4,950円で、8月19日午前8時45分の東証ToSTNeT-3で買付委託を行う。主要株主かつ筆頭株主の三菱電機から保有株売却の意向を受けており、取得の結果「主要株主である筆頭株主の異動」が発生する可能性がある。時価総額72.8億円に対し規模が大きいが、当日の売買代金は0.3億円と板は薄い。取得結果は19日8:45の取引終了後に公表される。",
            "sources": [
              {
                "label": "適時開示PDF(自己株式の取得・ToSTNeT-3)",
                "url": "https://kabutan.jp/disclosures/pdf/20260818/140120260818522425/"
              },
              {
                "label": "株探 個別",
                "url": "https://kabutan.jp/stock/?code=6822"
              }
            ]
          },
          {
            "code": "2221",
            "name": "岩塚製菓",
            "tag": "自社株買い",
            "direction": "up",
            "headline": "上限25万株(発行済の2.43%)・7億6500万円の自社株買い、19日朝ToSTNeT-3で買付",
            "detail": "取締役会で自己株式の取得を決議。取得上限250,000株は発行済株式総数(自己株式除く10,299,487株)の2.43%、取得価額の総額は上限7億6,500万円。8月18日終値3,060円で8月19日午前8時45分のToSTNeT-3において買付を委託する。目的は「経営環境の変化に対応した機動的な資本政策」。PBR0.53倍の低PBR銘柄。夜間PTSでの気配は形成されておらず、当日の売買代金も0.1億円と極めて薄い。",
            "sources": [
              {
                "label": "適時開示PDF(自己株式の取得・ToSTNeT-3)",
                "url": "https://kabutan.jp/disclosures/pdf/20260818/140120260818522527/"
              },
              {
                "label": "株探 個別",
                "url": "https://kabutan.jp/stock/?code=2221"
              }
            ]
          },
          {
            "code": "3695",
            "name": "GMOプロダクトプラットフォーム",
            "tag": "立会外分売",
            "direction": "down",
            "headline": "8月19日に122,300株の立会外分売を実施、分売値段1,389円(終値比2.94%ディスカウント)",
            "detail": "16:40に立会外分売の実施を発表。分売予定株式数122,300株、実施日は2026年8月19日(水)、分売値段1,389円で、算定基準日8月18日終値1,431円に対するディスカウント率は2.94%。買付申込限度は1人4,000株。目的はグロース市場の上場維持基準のうち流通株式比率適合に向けた流通株式数の増加。需給悪化要因で、分売値段が当日の株価の重石になりやすい。",
            "sources": [
              {
                "label": "適時開示PDF(立会外分売)",
                "url": "https://kabutan.jp/disclosures/pdf/20260818/140120260817521782/"
              },
              {
                "label": "株探 個別",
                "url": "https://kabutan.jp/stock/?code=3695"
              }
            ]
          },
          {
            "code": "4681",
            "name": "リゾートトラスト",
            "tag": "資本業務提携",
            "direction": "up",
            "headline": "連結子会社アドバンスト・メディカル・ケアが三菱商事と資本業務提携、第三者割当増資を実施",
            "detail": "16:00に開示。連結子会社の株式会社アドバンスト・メディカル・ケア(AMC)が三菱商事を引受先とする第三者割当増資を実施し資本業務提携を締結(契約締結日8月12日、払込予定日10月1日)。増資後もAMCは連結子会社のまま。国内一般健診事業のモデル変革、サプリメント・化粧品の海外展開、再生医療の新拠点開設(中之島再生医療センター、銀座クリニック等)、ASEAN・中東への先端医療拠点展開などで協業。同社はメディカル事業で2034年度営業利益200億円を目標に掲げる。増資規模・出資比率は開示されておらず、夜間PTSの気配も成立していない。",
            "sources": [
              {
                "label": "適時開示PDF(資本業務提携)",
                "url": "https://kabutan.jp/disclosures/pdf/20260818/140120260812518398/"
              },
              {
                "label": "株探 個別",
                "url": "https://kabutan.jp/stock/?code=4681"
              }
            ]
          },
          {
            "code": "3174",
            "name": "ハピネス・アンド・ディ",
            "tag": "下方修正",
            "direction": "down",
            "headline": "26年8月期の連結最終損益を5200万円の赤字→3億3500万円の赤字に下方修正",
            "detail": "15:40に業績修正を発表。26年8月期の連結最終損益を従来予想5,200万円の赤字→3億3,500万円の赤字(前期は8億0,800万円の赤字)へ下方修正し赤字幅が拡大。理由は主力の地金商品の販売が金価格の一旦のピークアウトで足踏みしたこと、雑貨部門を中心に物価上昇による節約志向の影響が顕著になったこと、および連結子会社AbHeri・No.の売上が計画未達。期末配当予想は変更なし。同時に中期経営方針の策定も開示。時価総額12.8億円と極小型で板は薄い。",
            "sources": [
              {
                "label": "株探ニュース(修正)",
                "url": "https://kabutan.jp/news/?b=k202608180007"
              },
              {
                "label": "株探 個別",
                "url": "https://kabutan.jp/stock/?code=3174"
              }
            ]
          },
          {
            "code": "3054",
            "name": "ハイパー",
            "tag": "株主優待",
            "direction": "up",
            "headline": "株主優待制度を再開、300株以上でデジタルギフト5,000円分を年1回贈呈",
            "detail": "取締役会で株主優待制度の再開を決議。毎年12月31日現在の株主名簿に記載された3単元(300株)以上の保有株主に対し、保有株数にかかわらず年1回一律でデジタルギフト5,000円分を贈呈する。出来高・流動性の向上と個人株主層の拡大が狙い。13時15分ごろの発表で後場急騰しストップ高で引けた。18日終値321円(300株＝約9.6万円)に対し優待5,000円は実質利回りが高く、PTSは338.2円(17:52、約+5.4%)。ただし時価総額31.8億円・売買代金3.9億円の超小型株。",
            "sources": [
              {
                "label": "適時開示PDF(株主優待制度の再開)",
                "url": "https://kabutan.jp/disclosures/pdf/20260818/140120260818522345/"
              },
              {
                "label": "株探 個別(PTS)",
                "url": "https://kabutan.jp/stock/?code=3054"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "売買代金トップ",
            "direction": "down",
            "headline": "AI・半導体一極集中相場の反動で急落、市場で最も売買が集中した銘柄",
            "detail": "終値57,150円(-4,690円、-7.58%)。高値63,350円(9:11)から安値56,630円(12:34)まで日中値幅6,720円(約11%)と荒い値動き。約定回数222,574回で全市場トップ、出来高53,235,400株・売買代金3兆1,707億円と資金集中度は突出している。個別の悪材料ではなく、金利上昇(米30年債5.3%＝19年ぶり、独10年債3.24%、日本10年債2.945%)を背景にしたAI・半導体一極集中相場の反動と株探は整理している。翌19日も指数のボラティリティ源になりやすい。",
            "sources": [
              {
                "label": "株探 キオクシアＨＤ 株価",
                "url": "https://kabutan.jp/stock/?code=285A"
              },
              {
                "label": "株探 明日の株式相場に向けて(8月18日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608181041"
              }
            ]
          },
          {
            "code": "6976",
            "name": "太陽誘電",
            "tag": "値下がり率トップ",
            "direction": "down",
            "headline": "AI・半導体関連の急落に連れ安しMLCC株が総崩れ、値下がり率トップの-11.5%",
            "detail": "終値9,991円(-1,304円、-11.54%)で東証プライム値下がり率トップ。始値11,230円から12:33に安値9,784円まで崩れ、1万円台を割り込む場面があった。出来高24,503,400株・売買代金2,571億円・約定回数81,991回と商いは極めて活発。株探の個別ニュースに8月18日付の会社材料はなく、業種別で電気機器が-3.72%と33業種中の下落トップだったことから、AI・半導体／電子部品への利益確定売りと長期金利上昇(新発10年債利回りが一時2.945%と約30年ぶり高水準)が主因。PTSは10,000.5円と小幅戻し。",
            "sources": [
              {
                "label": "株探 太陽誘電 株価",
                "url": "https://kabutan.jp/stock/?code=6976"
              },
              {
                "label": "株探 本日の【業種】騰落ランキング(8月18日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608180850"
              }
            ]
          },
          {
            "code": "6981",
            "name": "村田製作所",
            "tag": "大幅安",
            "direction": "down",
            "headline": "電子部品売りに巻き込まれ-9.58%、売買代金2,497億円と商いを伴った下げ",
            "detail": "終値7,496円(-794円、-9.58%)。始値8,290円から安値7,460円まで売られ、ほぼ安値引け。出来高31,992,000株・売買代金2,496億円。太陽誘電(-11.54%)と並びMLCC・電子部品セクターが総崩れとなった。個別の悪材料は確認されておらず、金利上昇局面でのハイテク・グロースからの資金流出が主因。PTSは7,462円と終値をさらに下回っており、夜間も戻りは鈍い。",
            "sources": [
              {
                "label": "株探 村田製作所 株価",
                "url": "https://kabutan.jp/stock/?code=6981"
              },
              {
                "label": "株探 下落率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              }
            ]
          },
          {
            "code": "3778",
            "name": "さくらインターネット",
            "tag": "逆行高",
            "direction": "up",
            "headline": "日経平均1,759円安のなか13%超の逆行高、国産生成AIの共同開発が材料",
            "detail": "終値4,300円(+500円、+13.16%)、高値は14:44の4,350円で高値引けに近い強さ。出来高5,024,600株・売買代金207.8億円・約定回数9,368回と大型株級の商いで、終値はVWAP4,136.53円を大きく上回る。情報通信研究機構(NICT)がプリファード・ネットワークスおよび同社と国産生成AIの共同開発で基本合意したと発表したことが材料で、一時ストップ高。データセンター／AIクラウド関連の物色も継続している。ただし収益寄与額は開示されておらず、業績インパクトは未確定。PTSは4,225円と終値比-1.7%。",
            "sources": [
              {
                "label": "株探 さくらインターネット 株価",
                "url": "https://kabutan.jp/stock/?code=3778"
              },
              {
                "label": "QUICK Money World「さくらネット株が一時ストップ高 国産AI開発を評価」",
                "url": "https://moneyworld.jp/news/05_00187950_news"
              }
            ]
          },
          {
            "code": "4392",
            "name": "FIG",
            "tag": "出来高・売買代金急増",
            "direction": "up",
            "headline": "上期営業49%増益とフィジカルAI／ドローン関連の思惑、空売り買い戻しも絡み逆行高",
            "detail": "終値1,325円(+95円、+7.72%)、一時1,377円(+12%)まで上昇。出来高21,367,600株・売買代金273.9億円と商いが膨らみ、約定回数48,746回はプライムでも上位(活況ランキング9位)。今月7日開示の26年12月期上期決算が営業利益+49%の5億8,200万円、通期進捗率58%と好調。AGV/AMRなど自動化ソリューションでフィジカルAI関連、48時間連続飛行の次世代インフラドローンでドローン関連としても物色され、外資系証券経由の空売り買い戻しも浮揚力になっていると株探は指摘。日経平均が-2.54%の日に逆行高した点が目立つが、新規の材料開示があったわけではない需給主導の面が強い。",
            "sources": [
              {
                "label": "株探 話題株ピックアップ【夕刊】(1)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608180980"
              },
              {
                "label": "株探 ＦＩＧ 株価",
                "url": "https://kabutan.jp/stock/?code=4392"
              }
            ]
          },
          {
            "code": "9101",
            "name": "日本郵船",
            "tag": "海運高",
            "direction": "up",
            "headline": "中東地政学リスクと原油高で海運が業種上昇率トップ、郵船は+4.53%と高値引けに近い",
            "detail": "終値6,784円(+294円、+4.53%)。始値6,501円から高値6,797円まで上昇し、ほぼ高値引け。出来高4,793,600株・売買代金322.4億円。ホルムズ海峡・紅海の地政学リスクと海上運賃上昇の思惑から海運業が業種別上昇率トップの+3.64%となり、商船三井(9104)も+3.80%の6,881円、売買代金348.7億円と資金が入った。WTI原油が84.50ドル(+2.6%)と上昇したことが直接の原動力で、AI・半導体からの資金シフト先として機能した。",
            "sources": [
              {
                "label": "株探 日本郵船 株価",
                "url": "https://kabutan.jp/stock/?code=9101"
              },
              {
                "label": "株探 本日の【業種】騰落ランキング(8月18日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608180850"
              }
            ]
          },
          {
            "code": "8995",
            "name": "誠建設工業",
            "tag": "ストップ高(比例配分)",
            "direction": "watch",
            "headline": "副首都構想の関連株として3営業日連続ストップ高、大引けで比例配分となり買い注文を残した",
            "detail": "終値2,380円(+400円、+20.20%)でストップ高比例配分。株探の大引け記事は「取引時間内に商い成立せず、1万5,100株の買い注文を残す」と明記しており、始値・高値・安値・終値がすべて15:30の2,380円、約定回数はわずか1回、出来高25,600株・売買代金0.6億円と、実質的にザラ場は一度も約定していない完全な配分銘柄。副首都法成立に伴い大阪府堺市地盤の分譲住宅会社が副首都関連に位置付けられ、超小型株ゆえ値幅取り狙いの個人資金が流入している(27年3月期1Qは売上高+59.3%だが営業損益は1,300万円の赤字)。翌19日は買い気配スタートで寄りが大きく遅れる可能性が高く、寄り付き前提のプランは組みにくい。",
            "sources": [
              {
                "label": "株探 本日の【ストップ高／ストップ安】(8月18日)",
                "url": "https://kabutan.jp/stock/news?code=150A&b=n202608180867"
              },
              {
                "label": "株探 誠建設工業 株価",
                "url": "https://kabutan.jp/stock/?code=8995"
              }
            ]
          },
          {
            "code": "2962",
            "name": "テクニスコ",
            "tag": "ストップ高",
            "direction": "watch",
            "headline": "半導体関連の思惑で寄り付きから終日ストップ高に張り付き、材料は確認できず",
            "detail": "終値1,659円(+300円、+22.08%)。9:24に始値＝高値＝ストップ高1,659円をつけて以降ほぼ動かず、出来高171,600株・売買代金2.9億円・約定回数わずか42回と板が極端に薄い。株探のストップ高一覧では「半導体関連」のテーマ表記のみで当日の個別材料ニュースはなく、材料不明の需給主導。直近材料は8月14日の決算(前期営業が一転赤字で下振れ着地、今期は黒字浮上へ)。独自放熱材「シルバーダイヤ」のデータセンター採用期待がSNSで語られているが会社開示ではない。PTSは1,991円(+20.0%)とさらに買われているが、板の薄さから寄りの値付きには注意。",
            "sources": [
              {
                "label": "株探 本日の【ストップ高／ストップ安】(8月18日)",
                "url": "https://kabutan.jp/stock/news?code=150A&b=n202608180867"
              },
              {
                "label": "株探 テクニスコ 株価",
                "url": "https://kabutan.jp/stock/?code=2962"
              }
            ]
          },
          {
            "code": "150A",
            "name": "JSH",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "寄り後の急落から切り返して大引け間際にストップ高、当日の個別材料は確認できず",
            "detail": "終値764円(+100円、+15.06%)。始値654円→安値636円(9:03)と一度マイナス圏に沈んだ後、15:07にストップ高764円をつけて引けた(出来高1,806,900株、売買代金12.8億円、約定回数4,246回、VWAP708.565円)。株探のストップ高一覧ではニュース／テーマ欄が空欄で、当日の新規材料は確認できず材料不明の需給主導。直近材料は8月14日の「100万株を上限とする自社株買いと配当予想の増額修正」。比例配分の記載はなく通常約定で引けている。PTSは780.9円と続伸。",
            "sources": [
              {
                "label": "株探 本日の【ストップ高／ストップ安】(8月18日)",
                "url": "https://kabutan.jp/stock/news?code=150A&b=n202608180867"
              },
              {
                "label": "株探 ＪＳＨ 株価",
                "url": "https://kabutan.jp/stock/?code=150A"
              }
            ]
          },
          {
            "code": "7035",
            "name": "and factory",
            "tag": "一時ストップ高",
            "direction": "watch",
            "headline": "出資先Skyfallの東証グロース新規上場承認で特別利益2億4200万円計上、一時ストップ高も失速",
            "detail": "終値292円(+33円、+12.74%)。10:06に一時ストップ高339円をつけたが引けにかけて失速し、高値から約14%押して終了(出来高3,455,900株、売買代金10.9億円、約定回数5,107回、VWAP314.65円＝終値はVWAP割れ)。17日引け後、出資先Skyfall(625A)の東証グロース上場承認に伴い保有株363,700株のうち181,900株を売却、特別利益2億4,200万円計上と発表。同じ材料でAmazia(4424)も+14.95%の369円だが、こちらは売買代金8.5億円と流動性基準に届かない。終値がVWAPを大きく下回っており、上値の重さが確認された形。",
            "sources": [
              {
                "label": "株探 話題株ピックアップ【夕刊】(3)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608180986"
              },
              {
                "label": "株探 ａｎｄ　ｆａｃｔｏｒｙ 株価",
                "url": "https://kabutan.jp/stock/?code=7035"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "3778",
            "name": "さくらインターネット",
            "tag": "X話題",
            "direction": "up",
            "headline": "国産生成AIの共同開発合意を材料に一時ストップ高、SNSでも「国策AI」テーマとして最も話題化",
            "detail": "8/18に情報通信研究機構(NICT)がプリファード・ネットワークスおよび同社と国産生成AIの共同開発で基本合意したと発表(報道ベースの事実)。X上では@fxpixerが「政府のAIデータセンター支援期待と短期需給」で+13.16%と実況、@tokyosokenは「ガバメントクラウド指定や生成AI向けGPU基盤への大規模投資などの国策テーマ性が再び強まり大口資金が集中」と評価。一方@xkentarowは「この地合いでこんなに上がってるのん？何か材料でもあったんか？」と驚く声も。値幅は事実材料に基づくが、収益寄与額は未開示で業績インパクトの部分は思惑レベルにとどまる。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「さくらインターネット」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%81%95%E3%81%8F%E3%82%89%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%8D%E3%83%83%E3%83%88"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "「明日の注目銘柄」リストへの登場回数が最多、ただし8/18は-7.6%と急落し強気・弱気が二分",
            "detail": "@trader27348036・@ASKA29949267・@nogi07nogi151など複数の「明日の注目銘柄」系アカウントが揃って285Aを挙げており、SNS上の言及頻度は当日最多クラス。一方@H69opXJNNTQ50pdは「キオクシア -7.6%(約-110円押し下げ)、この3銘柄だけで指数を946円分叩き落とした」と急落を指摘し、@mezase8ketaoverは「-7.6%にも拘らずゴールデンクロス突入」と逆に強気。@atom_880や@tsuba2002の「1月に推奨したキオクシアが18,845→95,550」といった投稿は典型的な実績自慢型のポジショントークで裏付けは取れない。出来高・値幅は十分だが方向感は完全に割れている。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「キオクシア」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%AD%E3%82%AA%E3%82%AF%E3%82%B7%E3%82%A2"
              },
              {
                "label": "Yahoo!リアルタイム検索「明日の注目銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "6327",
            "name": "北川精機",
            "tag": "X話題",
            "direction": "watch",
            "headline": "引け後の大幅増益・増配決算に「1週間で+23%先回り済み」と出尽くし警戒の声",
            "detail": "@nichi_yoが「本決算 売上高66.08億円、営業利益9.50億円、経常利益10.32億円、来期売上高100億円(+51.3%)」、@HK48077554が「増配 20円→23円(前期12円)→次期25円」と開示内容を転載しており、決算・増配は適時開示に基づく事実(@kgbukabuも15:41に配当開示を投稿)。一方で@wan_investorは「数字は文句なし、ただ株価は1週間で+23%先回り。出尽くし警戒の型」と警戒を表明し、@Japannext_jpの夜間取引ランキングでは-4.32%と既に売られている。強気・弱気が割れており寄り付きの方向は読みにくい。@IGoldeneggsが挙げる「投資単位引下げの検討開示」も流動性向上材料として言及されている。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「北川精機」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E5%8C%97%E5%B7%9D%E7%B2%BE%E6%A9%9F"
              }
            ]
          },
          {
            "code": "5803",
            "name": "フジクラ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "AI・半導体インフラ株の一斉反落で-2.90%も、デイトレ勢は「水曜も監視」と継続ウォッチ対象に",
            "detail": "@invest_ai_が「フジクラ(5803) -2.90%」と報告、@Ka_______DeEは「AI・半導体インフラ関連株が一斉に売り叩かれました」と急騰の反動を指摘、@t_ryoma1985もセクター別で「光デバイス -2.0%」と整理している。それでも@onakaitai_poopが「水曜も監視したい ・フジクラ ・東京エレクトロン ・三菱重工」と翌日も資金が残る銘柄に挙げるなど、板の厚さ(売買代金4,651億円)から短期資金の主戦場であり続けている。@atom_880や@METAL1824の「絶対に買うべき」「25倍のポテンシャル」といった投稿は根拠のない煽り寄り。個別の新規材料は当日確認できず、値動きは指数・米ハイテク株連動の需給要因が主。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「フジクラ 株」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%95%E3%82%B8%E3%82%AF%E3%83%A9%20%E6%A0%AA"
              }
            ]
          },
          {
            "code": "3103",
            "name": "ユニチカ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "新規材料は見当たらないが、デイトレ収支報告に頻出する低位の回転売買銘柄として話題継続",
            "detail": "@2xj1qOが「本日のデイトレ +29,200 銘柄：ユニチカ」(ショートでの利益)、@uruoilaboratoryが「+57,400円 主要銘柄：ユニチカ、FIG」、@mach175も「+29,710円」と、当日の損益報告に繰り返し登場。@trader27348036の「明日の注目銘柄」にも含まれる。ただし@jellycatt195263の「値下がりしましたが、まだ保有すべき？」や@OK62260884の損切り報告など弱気も混在し、@atom_880や@myeong_404の「絶対に買うべき日本株5選 第5位」系の投稿は典型的な集客目的のリスト投稿で信頼度は低い。当日は-9.13%の1,513円で売買代金346.2億円と商いは大きいが、新規の適時開示・材料は確認できず値動きは需給・思惑主導と見るべき。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ユニチカ」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%A6%E3%83%8B%E3%83%81%E3%82%AB"
              }
            ]
          },
          {
            "code": "2962",
            "name": "テクニスコ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "独自放熱材「シルバーダイヤ」のデータセンター採用期待でS高、低位半導体株として短期資金が集中",
            "detail": "@YW0W3F28eD47466が「さくら S高、テクニスコ S高」と当日のS高銘柄として挙げ、@raimu18282313は「明日の注目銘柄 8/18 ③(2962)テクニスコ 1,659円」と翌日の継続を予想。@kiokunirは「利益率40％以上を狙える独自開発の超冷却素材をデータセンターへ大量投下」と強気に語るが、これは個人の評価であって会社開示ではない。裏付けとしては株探報道で「シルバーダイヤはサンプル評価から試作受注に移行した案件が複数、米ハイテク企業から生成AI関連の引き合いが増加」との事実があるものの、@fRiQZFgmPqFxeCoが指摘する通り実態は「超低位・中小型株への短期資金集中」で需給主導の側面が強い。売買代金2.9億円と板が薄く、寄りの値付きに時間がかかる可能性が高い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「テクニスコ」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%86%E3%82%AF%E3%83%8B%E3%82%B9%E3%82%B3"
              }
            ]
          },
          {
            "code": "8995",
            "name": "誠建設工業",
            "tag": "X話題",
            "direction": "watch",
            "headline": "「副首都関連」の思惑で連日ストップ高、超小型株に個人の値幅取り資金が流入",
            "detail": "@takataka777012が「8/18 ストップ高 4銘柄…8995 誠建設 副首都関連銘柄として値幅取り狙いの資金流入が続く」と投稿、@_nemnyqn_や@d0Y5fbEkNR61624など複数の予想アカウントが「+20.20% S高」と結果報告している。副首都法成立で大阪府・市が有力候補地として注目されるなか、堺市地盤の分譲住宅会社である同社が「副首都構想関連」に位置付けられているのは市場での連想であり、会社側が副首都で具体的な受注を発表したわけではない(＝テーマ思惑)。@Ftan_fightersなど「昨日ピックした銘柄」系アカウントの煽りも目立ち、需給過熱の反動リスクが高い。比例配分で引けており翌朝の寄りは大きく遅れる可能性がある。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「8995 誠建設」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=8995%20%E8%AA%A0%E5%BB%BA%E8%A8%AD"
              }
            ]
          },
          {
            "code": "3054",
            "name": "ハイパー",
            "tag": "X話題",
            "direction": "watch",
            "headline": "13時15分の株主優待制度再開発表で後場S高、全上場銘柄で上昇率首位と実況が拡散",
            "detail": "@kkkno311が「ハイパー(3054)は後場ストップ高。きょう午後1時15分ごろ、株主優待制度を再開すると発表」、@yutaikurashiが「300株(3単元)以上でデジタルギフト5,000円分、権利月12月」と具体的な優待内容を投稿しており、優待再開は適時開示に基づく事実。@komoriappは「午前10時54分に240円まで沈んでいたが大引けはS高の321円、上昇率33.2%で4,310銘柄の首位」と値動きを整理している。材料自体は明確だが優待利回り妙味による一過性の需給イベントで、翌日の持続性については誰も具体的な根拠を示していない。売買代金3.9億円と小型で値動きは荒い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ハイパー 3054」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%8F%E3%82%A4%E3%83%91%E3%83%BC%203054"
              }
            ]
          }
        ]
      }
    ],
    "results": {
      "note": "日経平均が-3.16%と大幅続落した日で、5銘柄中で機能したのは『方向を決め打ちしない』見送り判断(キオクシア)と、数字で確定した減益ガイダンスを根拠にした戻り売り(パンパシHD、引けベース)の2件だった。外したのは押し目狙いの買い2件で、日本郵船は寄り値がその日の高値圏となり押し目が買われず、さくらインターネットは寄り後に不正アクセス第二報という新たな悪材料が出て崩れた。北川精機は『出尽くし売り』の見立て自体は当日の-15.88%で正しかったが、その売りが寄り付き前に-16.5%のギャップダウンとして出尽くしてしまい、寄り後は逆に+5%戻す形になった。悪材料が大きすぎて寄り前に消化されるケースでは、寄り→引けを取る売りプランは成立しないという教訓が残る。",
      "items": [
        {
          "rank": 1,
          "code": "7532",
          "name": "パン・パシフィック・インターナショナルHD",
          "side": "sell",
          "open": "828.5",
          "p30": "833.6",
          "close": "814.1",
          "gap": "-9.50%",
          "oc30": 0.62,
          "verdict30": "lose",
          "oc": -1.74,
          "verdict": "win",
          "note": "減益ガイダンスを受け寄りは828.5円(-9.5%)と大幅GD。寄り直後に837.5円まで戻したため30分基準では逆行したが、その後810円まで下押しし終値814.1円。戻り売りシナリオは引けベースでは想定通り機能した。"
        },
        {
          "rank": 2,
          "code": "6327",
          "name": "北川精機",
          "side": "sell",
          "open": "3,285",
          "p30": "3,450",
          "close": "3,310",
          "gap": "-16.52%",
          "oc30": 5.02,
          "verdict30": "lose",
          "oc": 0.76,
          "verdict": "lose",
          "note": "出尽くし売りは寄り付きで消化され-16.5%の大幅GDスタート。売られすぎから9:30までに+5.02%と急反発し、終値も寄り値を上回った。売り目線は両基準で不成立。"
        },
        {
          "rank": 3,
          "code": "9101",
          "name": "日本郵船",
          "side": "buy",
          "open": "6,884",
          "p30": "6,737",
          "close": "6,733",
          "gap": "+1.47%",
          "oc30": -2.14,
          "verdict30": "lose",
          "oc": -2.19,
          "verdict": "lose",
          "note": "寄り6,884円(+1.47%)が当日ほぼ高値で、9:00の6,893円以降は一貫して下押し。押し目狙いの前提だったが押し目が買われず両基準でマイナス。"
        },
        {
          "rank": 4,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "avoid",
          "open": "52,550",
          "p30": "51,720",
          "close": "49,950",
          "gap": "-8.05%",
          "oc30": -1.58,
          "verdict30": "win",
          "oc": -4.95,
          "verdict": "win",
          "note": "-8.05%のGDで始まり日中も49,580円まで売られ3日続落。方向を決め打ちしない見送り判断は両基準で正解となった。"
        },
        {
          "rank": 5,
          "code": "3778",
          "name": "さくらインターネット",
          "side": "buy",
          "open": "4,175",
          "p30": "4,160",
          "close": "3,915",
          "gap": "-2.91%",
          "oc30": -0.36,
          "verdict30": "flat",
          "oc": -6.23,
          "verdict": "lose",
          "note": "寄り4,175円から9:30までは4,160円とほぼ横ばいだったが、後場に崩れて安値引けに近い3,915円。前日の+13%逆行高は維持できず、買い方向は引けベースで不成立。"
        }
      ]
    }
  },
  {
    "date": "2026-08-17",
    "targetDate": "2026-08-18",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8/17(月)の東京市場は日経平均が前日比506円45銭高(+0.74%)の6万9,220円25銭と5日続伸した一方、TOPIXは13.09ポイント安(-0.31%)の4,184.11と9日ぶりに反落し、「指数は高いが中身は軟調」の一日となった。プライムの値下がり890銘柄が値上がり627銘柄を260あまり上回り、東証33業種で上昇したのはわずか8業種。指数を押し上げたのは値がさの半導体・AI関連で、キオクシアホールディングスが前週末比15.07%高の6万1,840円まで買われ、同社1銘柄の売買代金2兆8,420億円がプライム全体(約8兆9,500億円)の約32%を占める極端な一極集中となった。プライム売買代金は7/24以来の9兆円割れで、決算一巡による流動性低下が鮮明。朝方発表の4〜6月期GDP1次速報は実質年率1.1%増と3四半期連続プラスながら民間予測の中心値(年率2.2%増)を大きく下回り、個人消費が8四半期ぶりのマイナスに転じた。新発10年債利回りは一時2.930%と約30年ぶりの高水準に達し、7月の「骨太ショック」時を上回っている。日経平均の25日移動平均線からの上方カイ離率は5.03%で、過熱ゾーンの目安5%をやや超えた。 【8/18朝7時の更新】8/17の米国市場はダウが53,459.78ドル(-272.63/-0.51%)と続落、ナスダックも26,644.91(-84.25/-0.32%)と下げたが、SOX指数は12,621.00(+203.95/+1.64%)と逆行高。CME日経225先物(円建て9月限)は8/18 5:59時点で68,985円と大証ラージ9月限の日中終値69,290円に対し約305円安で、現物比200〜300円安のギャップダウンスタートが織り込まれている。ドル円は159円42銭前後とやや円安方向。指数はマイナススタート想定ながら、半導体・メモリだけは米サンディスク+8.88%・マイクロン+4.13%を受けて分が良く、8/17の「指数と中身の乖離」がもう一段はっきり出やすい朝となった。",
      "points": [
        {
          "label": "日経平均",
          "value": "69,220.25円 (+506.45 / +0.74%) 5日続伸",
          "note": "始値68,882.06円→高値69,225.57円→安値68,492.04円、出来高は概算20億9,249万株。プラス寄与度上位5はアドバンテスト(6857)・キオクシア(285A)・ソフトバンクG(9984)・東京エレクトロン(8035)・フジクラ(5803)で合計約708円の押し上げ。マイナス寄与度上位5はファストリ(9983)・ソニーG(6758)・KDDI(9433)・日東電工(6988)・トレンドマイクロ(4704)で合計約98円。25日移動平均線からの上方カイ離率は5.03%。"
        },
        {
          "label": "TOPIX",
          "value": "4,184.11 (-13.09 / -0.31%) 9日ぶり反落",
          "note": "プライムの値上がり627・値下がり890(値下がりが約57%)。売買代金は約8兆9,500億円で7/24以来の9兆円割れ。東証33業種で上昇は8業種のみ。上昇率上位は非鉄金属・海運業・ガラス土石・金属製品・石油石炭、下落率上位はパルプ紙・医薬品・卸売業・その他製品・小売業。"
        },
        {
          "label": "グロース250",
          "value": "763.46ポイント (+5.46 / 約+0.72%)",
          "note": "ストップ高11銘柄・ストップ安3銘柄。値上がり率上位はプロシップ(3763)+23.79%、FIG(4392)+17.14%、ギフティグループ(590A)+15.82%、キオクシア(285A)+15.07%、IBJ(6071)+11.77%と決算好感の中小型株が目立った。値下がり率上位は日本電子(6951)、アルバック(6728、ストップ安)、日機装(6376)、GMOペイメントゲートウェイ(3769)、コムチュア(3844)。"
        },
        {
          "label": "長期金利",
          "value": "新発10年債利回り 一時2.930% (約30年ぶりの高水準)",
          "note": "7月の「骨太ショック」時を上回り、フシ目の3%に接近。ただし当日はメガバンクの三菱UFJ(8306)・みずほ(8411)が冴えない値動きで、金利上昇が素直に銀行株買いにはつながらなかった。8/18は5年物国債の入札が予定されている。"
        },
        {
          "label": "CME日経225先物",
          "value": "68,985円 (8/18 5:59時点・円建て9月限)",
          "note": "★朝7時更新。大阪取引所ラージ9月限の8/17日中終値69,290円に対して約305円安、日経平均現物終値69,220.25円に対しては約235円安。大証ラージ9月限の夜間取引終値は68,970円(前日比-320円)、日経225miniは68,980円(-310円)、SGX夜間は68,980円。寄り前の織り込みは現物比おおむね200〜300円安のギャップダウンスタート。CME表示の前日比+270円はCME清算値同士の比較で大証比ではない点に注意。"
        },
        {
          "label": "NYダウ(前日8/17)",
          "value": "53,459.78ドル (-272.63 / -0.51%) 続落",
          "note": "★朝7時更新(確定値)。米・イラン間の「戦争終結を目指す覚書(MOU)」が17日に期限切れとなり、トランプ大統領が延長の意向はないと表明。ホルムズ海峡再開協議の難航でWTI10月限が83.65ドル(+2.13ドル/+2.61%)と続伸し、インフレ・財政懸念から30年債利回りが5.311%へ上昇したことが重荷となった。VIXは15.19(+6.60%)へ上昇。個別ではメタ-3.53%、マイクロソフト-3.04%、ナイキ-4.03%、L3ハリスがCEO辞任で-4.61%。"
        },
        {
          "label": "ナスダック(前日8/17)",
          "value": "26,644.91 (-84.25 / -0.32%)",
          "note": "★朝7時更新(確定値)。S&P500は7,745.06(-40.70/-0.52%)。一方でSOX指数(フィラデルフィア半導体株指数)は12,621.00(+203.95/+1.64%)と逆行高。AI関連ではアンソロピックの第2四半期売上高が前年同期の14倍超に増加したと投資家候補に説明したと伝わり、加えてラトニック商務長官の「トランプ政権はアップルが中国からメモリーチップを購入することを望まない」との発言報道でマイクロン+4.13%、サンディスク+8.88%。ソフトウエアサービスは売られており、半導体とソフトで明暗が分かれた。"
        },
        {
          "label": "米長期金利",
          "value": "米30年債 5.311% (2007年6月以来の高水準) / 米10年債 4.724%",
          "note": "★朝7時更新。原油高によるインフレ懸念と政府債務拡大への警戒から米国債が売られ、30年債は4bp超上昇して約19年ぶりの水準。10年債も2bp超上昇。日本の新発10年債も8/17に一時2.930%と約30年ぶり高水準で、日米そろって長期金利が上昇している構図。高PER・値がさグロースには逆風になりやすい。"
        },
        {
          "label": "ドル円",
          "value": "1ドル=159.42〜159.44円 (8/18 6:48〜6:51時点、前日比+0.07〜0.09円)",
          "note": "★朝7時更新。17日のNY市場では159円20銭〜159円60銭で推移し159円48銭で引け。米8月NY連銀製造業景気指数・8月NAHB住宅市場指数が予想外に改善したことに加え、対イラン協議の不調と原油高による長期金利上昇でドル買いが優勢だった。ユーロドルは1.1578ドル。前日夕方(159.07円)よりやや円安方向で、輸出株・インバウンド関連には追い風。"
        },
        {
          "label": "4〜6月期GDP(1次速報)",
          "value": "実質 前期比+0.3% / 年率+1.1% (3四半期連続プラス)",
          "note": "QUICKがまとめた民間予測の中心値(年率2.2%増)を大きく下回った。個人消費が前期比0.02%減で8四半期ぶりのマイナス、設備投資も1.2%減で2四半期連続マイナス。一方、ホルムズ海峡の事実上の封鎖による原油輸入の急減で輸入が1.5%減となり、外需寄与度プラス0.5ポイントが成長率を支えた形。"
        }
      ],
      "outlook": "★朝7時更新。8/18(火)の東京市場はCME日経225先物68,985円(大証比約-305円)を受けて小幅安スタートが基本線。前日の焦点だった米8月ニューヨーク連銀製造業景気指数は「予想外に改善」となり、8月NAHB住宅市場指数も改善したが、株式にはむしろ金利上昇要因として作用した。米・イランのMOU期限切れで原油(WTI10月限83.65ドル、+2.61%)が続伸し、米30年債利回りが5.311%と2007年6月以来の高水準に上昇。海運・石油関連にはプラス、空運・電力ガス・輸送コスト敏感セクターにはマイナスという色分けが出やすい。一方でSOX指数は+1.64%と逆行高で、サンディスク+8.88%・マイクロン+4.13%を受けたメモリ関連(キオクシアのADRは+13.44%、ただし円換算では東証終値とほぼ同値)への連想は残る。国内は5年物国債の入札があり、新発10年債が2.930%と約30年ぶりの高値圏にある局面での需給結果が債券・株式両市場の焦点。企業決算はパン・パシフィック・インターナショナルHD(7532)、北川精機(6327)、CREロジスティクスファンド(3487)の3社のみで材料の供給が細り、市場全体の売買代金がさらに減少する恐れがある。海外はドイツの8月ZEW景況感指数(18:00)、米7月住宅着工件数(21:30、予想135.0万戸)、米7月鉱工業生産(22:15)。7月開催分のFOMC議事要旨は日本時間8/20 3:00公表。27〜29日のジャクソンホール会議(FRBウォーシュ議長の発言)、8月末の27年度予算概算要求(防衛省が過去最大規模で調整との報道)も金利上昇圧力として意識される。",
      "sources": [
        {
          "label": "株探｜日経平均 大引け 5連騰、半導体関連が高く6万9000円台乗せ(8月17日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170957"
        },
        {
          "label": "株探｜明日の株式相場に向けて＝7万円復帰シナリオに試練か、長期金利は「骨太ショック」上回る",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170982"
        },
        {
          "label": "株探｜明日の為替相場見通し＝米NY連銀製造業景気指数など注目",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170986"
        },
        {
          "label": "株探｜外為：1ドル159円12銭前後とドル高・円安で推移",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608171011"
        },
        {
          "label": "株探｜ストップ高／ストップ安 引け(8月17日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170784"
        },
        {
          "label": "株探｜本日の注目個別銘柄(8月17日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170865"
        },
        {
          "label": "株探｜動意株17日(大引け)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170757"
        },
        {
          "label": "株探｜PTSナイトタイム(8月17日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170979"
        },
        {
          "label": "株探｜会社開示情報一覧",
          "url": "https://kabutan.jp/disclosures/"
        },
        {
          "label": "日本経済新聞｜4〜6月の実質GDP年率1.1%増 3四半期連続プラス",
          "url": "https://www.nikkei.com/article/DGXZQOUA122YX0S6A810C2000000/"
        },
        {
          "label": "★朝更新 株探｜ダウ平均は続落 ナスダックも下げに転じる 半導体は上昇＝米国株概況",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608180046"
        },
        {
          "label": "★朝更新 株探｜17日の米国市場ダイジェスト(続落、対イラン和平交渉行き詰まり)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608180070"
        },
        {
          "label": "★朝更新 株探｜日経225先物 18日夜間取引終値＝320円安、6万8970円",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608180057"
        },
        {
          "label": "★朝更新 投資の森｜225先物 CME/SGX/大取 夜間リアルタイム",
          "url": "https://nikkei225jp.com/cme/"
        },
        {
          "label": "★朝更新 株探｜NY為替 米8月NY連銀製造業景気指数などが予想外に改善",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608180067"
        },
        {
          "label": "★朝更新 株探｜今日の注目スケジュール(独ZEW期待指数、米住宅着工件数など)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608180066"
        },
        {
          "label": "★朝更新 株探｜PTS夜間 上昇率ランキング",
          "url": "https://kabutan.jp/warning/pts_night_price_increase"
        },
        {
          "label": "★朝更新 投資の森｜ADR日本株一覧",
          "url": "https://nikkei225jp.com/adr/"
        }
      ]
    },
    "themes": [
      "AI・半導体(キオクシア285Aが1銘柄でプライム売買代金の約32%、アドバンテスト6857・東京エレクトロン8035も上昇)",
      "電線・光通信(前週末のコーニング上昇を受けフジクラ5803が+7.29%、日経平均プラス寄与5位)",
      "非鉄金属(東証33業種の上昇率トップ、JX金属5016が4,000円台回復)",
      "海運(33業種の上昇率2位)",
      "防衛・重工(三菱重工7011が買い集める。防衛省が27年度概算要求を過去最大規模で調整と報道)",
      "宇宙開発関連(人気テーマ6位、JAXAが火星衛星探査計画MMXの機体を公開)",
      "4-6月期決算プレイ(上方修正・増配・初配当の中小型が軒並みストップ高)",
      "AX/DX・新リース会計基準対応(プロシップ3763が+23.79%、LiNKX584Aがストップ高)",
      "副首都・大阪関連(誠建設工業8995が2日連続ストップ高)",
      "長期金利3%接近によるバリュー株シフト(ホンダ7267・ダイセル4202など)",
      "半導体製造装置・計測の決算失望売り(アルバック6728がS安、日本電子6951が-16.07%)"
    ],
    "prices": {
      "3103": {
        "close": "1,665",
        "change": "+4.45%",
        "turnover": "965.8億円"
      },
      "3168": {
        "close": "1,570",
        "change": "+4.67%",
        "turnover": "2.2億円"
      },
      "3763": {
        "close": "2,503",
        "change": "+23.79%",
        "turnover": "5.7億円"
      },
      "3810": {
        "close": "228",
        "change": "+7.55%",
        "turnover": "10.6億円"
      },
      "4392": {
        "close": "1,230",
        "change": "+17.14%",
        "turnover": "196.2億円"
      },
      "4424": {
        "close": "321",
        "change": "+0.31%",
        "turnover": "0.3億円"
      },
      "4582": {
        "close": "73",
        "change": "+2.82%",
        "turnover": "0.3億円"
      },
      "5010": {
        "close": "326",
        "change": "+32.52%",
        "turnover": "0.6億円"
      },
      "5016": {
        "close": "4,000",
        "change": "+5.68%",
        "turnover": "677.5億円"
      },
      "5027": {
        "close": "723",
        "change": "不明",
        "turnover": "14.0億円"
      },
      "5803": {
        "close": "6,078",
        "change": "+7.29%",
        "turnover": "3893.0億円"
      },
      "6045": {
        "close": "2,092",
        "change": "+23.64%",
        "turnover": "0.7億円"
      },
      "6071": {
        "close": "940",
        "change": "+11.77%",
        "turnover": "21.3億円"
      },
      "6444": {
        "close": "203",
        "change": "0.00%",
        "turnover": "0.4億円"
      },
      "6613": {
        "close": "2,083",
        "change": "+15.34%",
        "turnover": "111.5億円"
      },
      "6728": {
        "close": "7,870",
        "change": "-16.01%",
        "turnover": "189.2億円"
      },
      "6857": {
        "close": "37,780",
        "change": "+2.47%",
        "turnover": "2494.1億円"
      },
      "6951": {
        "close": "7,425",
        "change": "-16.07%",
        "turnover": "88.8億円"
      },
      "6976": {
        "close": "11,295",
        "change": "+2.54%",
        "turnover": "1661.0億円"
      },
      "7011": {
        "close": "4,350",
        "change": "+2.26%",
        "turnover": "715.7億円"
      },
      "7035": {
        "close": "259",
        "change": "+0.39%",
        "turnover": "0.1億円"
      },
      "7532": {
        "close": "909.1",
        "change": "-1.87%",
        "turnover": "69.0億円"
      },
      "7716": {
        "close": "3,215",
        "change": "-1.98%",
        "turnover": "7.0億円"
      },
      "8061": {
        "close": "3,040",
        "change": "-1.46%",
        "turnover": "3.6億円"
      },
      "8070": {
        "close": "877",
        "change": "-1.35%",
        "turnover": "1.2億円"
      },
      "8995": {
        "close": "1,980",
        "change": "+25.32%",
        "turnover": "13.1億円"
      },
      "9344": {
        "close": "1,139",
        "change": "+15.17%",
        "turnover": "0.1億円"
      },
      "9467": {
        "close": "1,201",
        "change": "+19.74%",
        "turnover": "10.9億円"
      },
      "9563": {
        "close": "401",
        "change": "+24.92%",
        "turnover": "0.2億円"
      },
      "285A": {
        "close": "61,840",
        "change": "+15.07%",
        "turnover": "28419.8億円"
      },
      "584A": {
        "close": "3,270",
        "change": "+18.05%",
        "turnover": "4.8億円"
      },
      "590A": {
        "close": "1,376",
        "change": "+15.82%",
        "turnover": "15.7億円"
      }
    },
    "plans": {
      "note": "8/18は決算がパン・パシフィックHDなど3社だけで材料の供給が細る。一方、8/17引け後の適時開示には東京産業への買集め(西華産業が議決権19.62%へ)、ナカニシの約40億円自己株買い(8/18朝8時45分ToSTNeT-3)、Skyfall上場に伴うAmazia・and factoryの含み益顕在化など「効きそうな材料」が並んだ。ただしこれらはいずれも当日売買代金が0.1〜7.0億円と薄く、流動性ルール(10億円以上)を満たさないためプランには入れていない。材料の強さと執行のしやすさが噛み合っていないのが今回の特徴で、プランは売買代金の裏付けがある大型・中型に絞っている。本日の答え合わせは30分の物差しで1勝3敗1分、引けで2勝2敗1分。とくにシチズン時計は+4.07%のGU後に9:30までで-4.65%と急速に売られ、上方修正という明確な好材料でも「GUで寄った後に追随が続かない」ケースが目立った。逆に見送りにしたネクソンは寄り→引けで-9.08%と下落し、寄り遅れリスクを理由に降りた判断は機能した。地合いは日経5日続伸で25日線カイ離5.03%と過熱気味、しかもTOPIXは反落・値下がり890銘柄と中身が弱い。GUした好材料株を寄りから追う形は8/17に続いて不利になりやすいと見て、上位プランでも「寄り値を維持できるかの確認」を条件に置いている。 【8/18朝7時の更新】CME先物が大証比約305円安で、指数は小幅安スタートの想定に変わった。ただし米SOX指数は+1.64%の逆行高(サンディスク+8.88%・マイクロン+4.13%)で、半導体・メモリだけは分が良い。夜間PTSではフジクラ+1.22%(6,152円)と唯一プラス幅を伸ばし、逆にJX金属は3,950円(-1.25%)とプランの条件である4,000円を割った状態で朝を迎えているため、両者のスコアを入れ替える方向で調整した。アルバックは売り目線だが夜間PTSが7,920円(+0.64%)とS安値を上回り、さらに半導体セクター全体が米国で買われたため戻りが出やすくなったと見てスコアを下げている。プラン外では夜間PTSでアクシスコンサルティング(9344)+26.34%、Amazia(4424)+24.61%、サイバーステップ(3810)+14.47%、日本精蝋(5010)+11.66%が上位に並んだが、いずれも当日売買代金が薄く流動性ルール(10億円以上)を満たさないためプラン化していない。",
      "items": [
        {
          "rank": 1,
          "code": "5803",
          "name": "フジクラ",
          "side": "buy",
          "stance": "電線・光通信テーマの継続を寄り値維持で確認",
          "confidence": "中",
          "confidenceScore": 65,
          "basis": "当日+7.29%の高値引け × 売買代金3,893億円 × 前週末のコーニング上昇を受けた電線・光通信テーマ × 日経平均プラス寄与度5位 × X・YouTubeで複数言及 ★朝更新: 夜間PTS 6,152円(+1.22%)でPTS夜間売買代金4位、米SOX指数+1.64%の逆行高",
          "scenario": "前週末に米コーニングが上昇したことを受けて電線・光ファイバー株に資金が向かい、フジクラは8/17に6,078円(+7.29%)の高値引けとなった。売買代金3,893億円と流動性が厚く、日経平均のプラス寄与度でも5位に入っている。X(@k_koga555 が値上がり上位として言及、@wolfmuratafan の話題株ダイジェストで言及者11人)やYouTube「チャートで見る明日の注目銘柄」でも名前が重なった。★朝7時更新: 夜間PTSは00:31時点で6,152円(+74円/+1.22%)まで買われ、PTS夜間の売買代金は全市場4位(7億8,100万円)。夕方時点(6,066円/-0.20%)から夜間に買いが入った形で、前日の見立てより追随の確認が取れている。米SOX指数も+1.64%と逆行高。ただしADR(FJIKY)は19.06ドル(+6.48%)ながら円換算6,078円で東証終値と同値、CME先物は大証比305円安のため、地合いとしては小幅安スタートの中で個別が逆行できるかを見る形になる。高値引けの勢いを引き継いでGUで寄った場合に、寄り値を上回って推移できるかを見るのが基本シナリオ。",
          "entry": "寄り付きは追わない。GU後に寄り値を下回らないまま5〜15分推移することを確認してから。始値を割ったまま戻らない場面は見送る。",
          "invalidation": "寄り値を明確に下回った後、前日終値6,078円まで押し戻された時点で無効。当日安値5,720円圏まで下げた場合も同様。",
          "risk": "終値=当日高値6,078円の高値引けで、GU寄り天からそのまま下げ続けるパターンは8/17のシチズン時計(GU+4.07%→9:30で-4.65%)で実際に起きている。テーマ株なので米コーニングや半導体関連の夜間動向が反転すると前提が崩れる。TOPIXは9日ぶり反落・値下がり890銘柄と中身が弱く、指数の押し上げ役に資金が偏った状態が続く保証はない。YouTubeでは「キオクシアとフジクラが崩壊招く」と反落警戒の見立ても出ており、市場の見方は一致していない。"
        },
        {
          "rank": 2,
          "code": "6728",
          "name": "アルバック",
          "side": "sell",
          "stance": "決算失望のストップ安後、戻り売り目線",
          "confidence": "中",
          "confidenceScore": 50,
          "basis": "26年6月期営業益-26.1%＋今期計画がコンセンサス未達でストップ安 × 売買代金189.2億円で比例配分ではなく場中に商い成立 × レーティング日報で「弱気継続」 × 同業の日本電子も8/17に-16.07% ★朝更新: 夜間PTS 7,920円(+0.64%)でS安値を上回り、米SOX指数+1.64%と逆風要素が出たためスコアを57→50に引き下げ",
          "scenario": "8/14引け後の26年6月期決算は営業利益195.98億円(前期比26.1%減)で、27年6月期は280億円(同42.9%増)見通しながら市場コンセンサスに届かず物足りないと受け止められ、8/17は7,870円(-1,500円、-16.01%)のストップ安となった。半導体・電子部品製造装置は増収でもディスプレー・エネルギー関連装置が反動減となる見込み。比例配分ではなく場中に商いが成立してS安引けし、売買代金189.2億円と流動性も確保されているため翌朝は素直に寄ると考えられる。同じ計測・装置系の日本電子(6951)も8/17に-16.07%と続落し、寄り→引けで-3.47%と戻りが鈍かった。GDまたは小幅安で寄った後、戻りが前日終値7,870円に届かないなら売り目線を継続するのが基本シナリオ。",
          "entry": "寄りから飛びつかない。寄り後の戻り高値が前日終値7,870円に届かず、その戻り高値を割り込む動きを確認してから。",
          "invalidation": "前日終値7,870円を回復して維持する場面、または寄り値から+2%以上のリバウンドが出た時点で無効。",
          "risk": "★朝7時更新: ストップ安の翌日は自律反発が出やすく、夜間PTSは23:53時点で7,920円(+50円/+0.64%)とS安値をわずかに上回っており、追加の売り圧力は確認できないどころか小幅買い戻し方向。さらに8/17の米国市場ではSOX指数が+1.64%と逆行高(サンディスク+8.88%、マイクロン+4.13%)で、半導体製造装置セクター全体に買いが入りやすい地合いになった。8/17の答え合わせでも売り目線に置いた荏原製作所が寄り→引けで+3.92%と切り返して外れており、GD後の反発で踏まれるリスクは現に起きている。信用の取り組みや逆日歩の状況は未確認。"
        },
        {
          "rank": 3,
          "code": "5016",
          "name": "JX金属",
          "side": "buy",
          "stance": "非鉄セクター主導＋機関の選別買い報道、4,000円維持を条件に",
          "confidence": "中",
          "confidenceScore": 46,
          "basis": "東証33業種で非鉄金属が上昇率トップ × 日本経済新聞「海外運用担当者、JX金属・サンリオを厳選買い」報道 × Xで「明日の特選3銘柄」に選定 × 売買代金677.5億円 ★朝更新: 夜間PTSが3,950円(-1.25%)とプランの条件である4,000円を割って推移しているためスコアを55→46に引き下げ",
          "scenario": "8/17は非鉄金属が東証33業種の上昇率トップとなり、JX金属も4,000円(+5.68%)と節目の4,000円台を回復した。日本経済新聞が同日13時台に「海外運用担当者、JX金属・サンリオを厳選買い」と配信しており、Xでも@G_AM_ERA が銅・半導体材料・EV関連のテーマで「明日の特選3銘柄」に挙げるなど、報道と個人発信の両方で名前が重なった。売買代金677.5億円で寄り付きの執行に問題は出にくい。節目の4,000円を維持したまま推移するかを見るのが基本シナリオ。★朝7時更新: 夜間PTSは00:33時点で4,032円まで買われた後に軟化し、01:32時点では3,950円(-50円/-1.25%)と節目の4,000円を割った水準で朝を迎えた。プランの前提条件(4,000円維持)を満たさない状態で寄る可能性が高く、条件どおりなら見送りに傾く。ADR(JXAMY)は直近取引が8/14で更新されておらず、8/18朝の判断材料には使えない。",
          "entry": "4,000円を維持していることを確認してから。4,000円を割った状態で寄った場合は見送る。",
          "invalidation": "当日安値3,816円を下回った時点、または非鉄・半導体材料セクター全体が売られる展開になった時点で無効。",
          "risk": "材料が会社固有の決算数値ではなくセクターの流れと報道であり、銅価格や半導体材料の外部要因が反転すると根拠が消える。Xの「特選銘柄」は発信者の実績・根拠が裏取りできておらず思惑の域を出ない。長期金利が約30年ぶりの高値圏にあり、景気敏感・バリューへの資金の向きは金利と為替の動き次第で変わりやすい。"
        },
        {
          "rank": 4,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "avoid",
          "stance": "売買代金の一極集中と過熱で寄り付きは見送り",
          "confidence": "低",
          "confidenceScore": 38,
          "basis": "1銘柄でプライム売買代金の約32%(2兆8,420億円) × 日中値幅7,500円(約14%) × SNS言及数トップだが強気・弱気が混在 × 日経平均の25日線カイ離5.03%の過熱地合い",
          "scenario": "8/17のキオクシアは6万1,840円(+8,100円、+15.07%)、売買代金2兆8,420億円でプライム全体(約8兆9,500億円)の約32%を1銘柄で占め、約定回数17万6,950回で市場トップの活況となった。投資家向け説明会後のサンディスクへの市場評価が好転した流れに追随した形で、日経平均を押し上げた主役でもある。ただし安値5万4,580円→高値6万2,080円と日中で7,500円(約14%)の値幅があり、値がさゆえシステマティックファンドの売買で寄り付きの方向が振れやすい。SNSでは言及数トップだが、YouTubeでは「キオクシアとフジクラが崩壊招く」と警戒側の見立ても出ており方向感は一致していない。★朝7時更新: 夜間PTSは00:45時点で6万3,650円まで買われた後、04:13時点では6万2,210円(+370円/+0.60%)へ水準を切り下げた。PTS夜間の売買代金は111億3,700万円で全市場トップと、夜間も資金の一極集中が続いている。ADR(KXIAY)は38.75ドル(+13.44%)だが円換算では6万1,793円で東証終値6万1,840円に対し-0.08%とほぼ同値であり、ADRの上昇率だけを見て強気に取るのは誤り。米サンディスク+8.88%・マイクロン+4.13%でメモリの地合い自体は良い一方、夜間の高値からは1,400円以上下げており方向感は定まっていない。寄り付きから方向を取りにいく場面ではないというのが基本シナリオ。",
          "entry": "寄り付きは見送り。前場の値幅が落ち着き方向が定まってから改めて見る対象。",
          "invalidation": "見送り前提のためエントリー条件は置かない。仮に入るなら日中値幅が前日の7,500円から明確に縮小していることが最低条件。",
          "risk": "1銘柄で市場売買代金の3割を占める状態は指数連動の売買フローに支配されやすく、個別材料と無関係に寄りから数%動きうる。値がさのため1単位あたりの損益額が大きく、想定より広い逆行で資金管理が崩れやすい。"
        },
        {
          "rank": 5,
          "code": "4392",
          "name": "FIG",
          "side": "avoid",
          "stance": "材料なき需給相場、2日目の逆回転を警戒して見送り",
          "confidence": "低",
          "confidenceScore": 32,
          "basis": "新規材料が確認できず(株探「特に新規材料ないがリバウンド狙いの短期資金流入」) × 日中値幅28%(994〜1,279円) × 8/14に続く2日連続の需給相場 × PTSは+0.41%で夜間の追随なし",
          "scenario": "8/17のFIGは1,230円(+180円、+17.14%)、出来高1,666万5,100株・売買代金196億円で売買代金増加・約定回数の上位に浮上した。ただし始値1,050円→安値994円→高値1,279円→終値1,230円と日中値幅が28%に達する荒い値動きで、株探の「前日に動いた銘柄」でも新規材料はなく短期資金のリバウンド狙いと説明されている。8/14にも半導体製造装置関連としてストップ高を付けており、2日続けて需給主導で回転している状態。★朝7時更新: 夜間PTSは23:58時点で1,265円(+35円/+2.85%)と小幅高だが、PTSの上昇率・売買代金いずれのランキングにも顔を出しておらず商いは薄い。株探のニュース一覧にも8/17の個別材料記事はなく、上昇要因は依然として特定できていない。材料の裏付けがないまま値幅だけが大きい銘柄は翌日の方向が読めず、寄りから取りにいく根拠が乏しいというのが基本シナリオ。",
          "entry": "寄り付きは見送り。",
          "invalidation": "見送り前提のためエントリー条件は置かない。会社から新規の開示が出た場合は前提が変わる。",
          "risk": "材料がないため下げ始めても下値の目安となる根拠がなく、日中値幅28%の水準がそのまま下方向に出ると1回の逆行で大きな損失になりうる。上に行った場合も追随の根拠を示せない。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "8070",
            "name": "東京産業",
            "tag": "買集め",
            "direction": "up",
            "headline": "西華産業が東京産業株を最大6.63%追加取得し、議決権ベースで19.62%まで引き上げる「買集め行為」を開示。",
            "detail": "8/17 16時、西華産業(8061)が東京産業株を最大1,900,000株(発行済株式総数の6.63%)取得すると発表。議決権比率では最大7.14%の取得で、取得後の保有議決権比率は19.62%に達する。取得期間は2026年8月18日〜12月30日(予定)で、金融商品取引法167条1項の「公開買付けに準ずる買集め行為」に該当するとして開示された。夜間PTSは925円(東証終値877円比+5.5%、18:03)と買われている。20%近い大株主の出現でTOB・資本再編への思惑が働きやすい構図だが、公開買付けの予告ではない点に注意。なお当日の売買代金は1.2億円と極端に薄く、寄り付きで値がつくのが遅れやすいためプラン化は見送っている。",
            "sources": [
              {
                "label": "株探(開示PDF・西華産業)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521817/"
              },
              {
                "label": "株探 東京産業",
                "url": "https://kabutan.jp/stock/?code=8070"
              }
            ]
          },
          {
            "code": "8061",
            "name": "西華産業",
            "tag": "買集め",
            "direction": "watch",
            "headline": "買い手側として東京産業株を最大6.63%取得、議決権19.62%へ。",
            "detail": "同業卸の東京産業(8070)株を最大1,900,000株、2026年8月18日から12月30日にかけて取得すると決議。議決権ベースの取得は最大7.14%で、取得後の保有議決権比率は19.62%となり、持分法適用や将来の経営統合を意識させる水準に入る。取得金額は東京産業の8/17終値877円換算で概算16〜17億円規模となり、時価総額1,124億円の同社にとって財務負担は限定的。開示文には市場株価の状況によっては上限まで買付けない可能性があると明記されている。材料の主役は被買収側の8070で、8061自体のPTS気配は17時台時点で成立なし。当日売買代金3.6億円。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521817/"
              },
              {
                "label": "株探 西華産業",
                "url": "https://kabutan.jp/stock/?code=8061"
              }
            ]
          },
          {
            "code": "7716",
            "name": "ナカニシ",
            "tag": "自己株買い",
            "direction": "up",
            "headline": "約40億円・発行済の1.50%を8/18朝8時45分のToSTNeT-3で買付け委託。",
            "detail": "8/17 16時30分発表。2月12日および8月7日の取締役会決議に基づく自己株式取得の具体的方法を決定し、本日終値3,215円で2026年8月18日午前8時45分の東証ToSTNeT-3にて買付けを委託する。取得上限は1,244,100株(自己株式を除く発行済株式総数の1.50%)、取得価額上限は3,999,781,500円(約40億円)。同決議に基づく7月31日までの取得実績は0株で、今回が実質的な初回執行にあたる。ToSTNeT-3は前日終値での約定のため寄り付き前の需給が読みやすい。取得結果は8月18日8時45分の取引終了後に公表される。PTS気配は17時台時点で成立なし。当日売買代金7.0億円で流動性ルール(10億円)には届かない。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521814/"
              },
              {
                "label": "株探 ナカニシ",
                "url": "https://kabutan.jp/stock/?code=7716"
              }
            ]
          },
          {
            "code": "4424",
            "name": "Amazia",
            "tag": "上場承認",
            "direction": "up",
            "headline": "出資先のリワード広告企業Skyfallが東証グロース上場承認、保有株の一部売出しで売却益発生へ。",
            "detail": "8/17 17時10分発表。出資先の株式会社Skyfall(リワードマーケティングPF『SKYFLAG』運営)が同日東証グロース市場への新規上場承認を取得し、上場日は2026年9月17日を予定。Amaziaは2023年9月に資本業務提携を締結しており、上場に伴い保有株の一部売出しに参加する予定。売却益や保有継続株の評価による連結業績への影響は「公開価格の決定等を踏まえ精査中で現時点では未定」としている。時価総額が約21.7億円と小さいため含み益顕在化のインパクトは相対的に大きい。夜間PTSは394円(東証終値321円比+22.7%、18:12)とPTS上昇率上位。ただし金額が未定である点と、当日売買代金0.3億円という板の薄さには注意が必要。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521715/"
              },
              {
                "label": "株探 PTSナイトタイム",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170979"
              }
            ]
          },
          {
            "code": "7035",
            "name": "and factory",
            "tag": "特別利益",
            "direction": "up",
            "headline": "同じSkyfall上場に伴い保有株の半数を売出し、特別利益約2.42億円を計上へ。",
            "detail": "8/17 17時01分発表。投資先の株式会社Skyfallが東証グロース市場への新規上場承認を取得。保有する363,700株のうち181,900株(ちょうど半数)を売出す予定で、有価証券届出書提出時の想定発行価格1株1,500円をベースとした試算により、2027年8月期通期決算で特別利益約242百万円を計上する見通し。売出し後も残り半数を保有し資本業務提携は継続する。時価総額約29.2億円に対し特別利益2.42億円は8%超の規模。Amazia(4424)と同じ材料の連想銘柄で、PTS気配は17時台時点で成立なし(出遅れ余地)。利益額は売出し時株価により変動する。当日売買代金0.1億円と極端に薄い。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521794/"
              },
              {
                "label": "株探 and factory",
                "url": "https://kabutan.jp/stock/?code=7035"
              }
            ]
          },
          {
            "code": "6444",
            "name": "サンデン",
            "tag": "特別利益",
            "direction": "up",
            "headline": "赤城事業所の不動産を80億円で産業ファンド投資法人へ売却、特別利益約33億円を計上へ。",
            "detail": "8/17 16時発表。保有する「サンデンフォレスト／赤城事業所」(群馬県前橋市)の不動産売買契約を締結。譲渡価額80億円に対し帳簿価格44億円で、2026年12月期第4四半期に固定資産売却益として特別利益約33億円を計上する見込み。譲渡先は産業ファンド投資法人(3249)で、15年の定期建物賃貸借によるセール・アンド・リースバック方式のため生産活動への影響はない。引渡・代金受領は2026年10月1日予定。資金は有利子負債の削減と成長投資に充当する。時価総額約229億円に対し譲渡額80億円・特別利益33億円と規模は大きいが、通期業績予想の修正は米関税政策等の不確実性を理由に見送っており、PTS気配も17時台時点で成立なし。当日売買代金0.4億円。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521599/"
              },
              {
                "label": "株探 サンデン",
                "url": "https://kabutan.jp/stock/?code=6444"
              }
            ]
          },
          {
            "code": "3168",
            "name": "MERF",
            "tag": "増配",
            "direction": "up",
            "headline": "特別配当10円を上乗せし2026年8月期の年間配当を40円へ、前期20円から倍増。",
            "detail": "8/17 15時30分発表。2026年8月期の期末配当を1株20.00円(普通配当10.00円＋特別配当10.00円)に決定し、直近予想の10.00円から10円増額修正。年間配当は普通20円＋記念10円＋特別10円の合計40.00円となり、前回予想30.00円から10円増、前期実績20.00円からは倍増となる。配当金総額は282百万円。基準日は2026年8月31日、効力発生日は11月20日で、11月19日開催予定の第41期定時株主総会に付議する。理由は「今期の堅調な業績推移を背景に株主への感謝の意を表すため」。終値1,570円ベースの年間利回りは約2.5%。夜間PTSは1,650.3円(終値比+5.1%、17:56)。当日売買代金2.2億円。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521679/"
              },
              {
                "label": "株探 MERF",
                "url": "https://kabutan.jp/stock/?code=3168"
              }
            ]
          },
          {
            "code": "3810",
            "name": "サイバーステップホールディングス",
            "tag": "提携",
            "direction": "up",
            "headline": "中国Hi-Think(信華信技術)らと日本市場向けAIコールセンターサービスの共同事業で基本合意。",
            "detail": "8/17 15時30分発表。信華信技術股份有限公司(Hi-Think Technology、1996年設立・連結売上高約31.48億元＝約752億円、従業員1万人超)およびDIRECT CHINA株式会社と、日本市場向けAIコールセンターサービスの共同開発・商用展開を目的とする戦略的業務提携の基本合意書を締結した。子会社NAXAのAI音声・ナレーション技術で日本語音声品質を最適化し、提携先のAIコールセンター基盤と組み合わせる構想。ただし開示文には「個別の取引条件等を確定する本契約ではない」と明記されており、業績への影響額は示されていない(基本合意段階)。夜間PTSは260.7円(東証終値228円比+14.3%、18:11)と大幅高。当日売買代金は10.6億円で流動性ルールは満たすが、材料が金額未定の基本合意にとどまるためプランには入れていない。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817521620/"
              },
              {
                "label": "株探 サイバーステップHD",
                "url": "https://kabutan.jp/stock/?code=3810"
              }
            ]
          },
          {
            "code": "4582",
            "name": "シンバイオ製薬",
            "tag": "希薄化",
            "direction": "down",
            "headline": "EVO FUND向けに私募債と行使価額修正条項付新株予約権(コミット・イシュー)を発行、希薄化懸念。",
            "detail": "8/17 17時55分発表(当日の開示で最も遅い時間帯)。EVO FUNDとの無担保社債ファシリティ契約を9月3日に締結し、第2回無担保普通社債(私募債)を発行、同社債を含め今後最大5億円を複数回に分けて発行する予定。あわせてEVO FUNDを割当予定先とする第70回・第71回新株予約権(いずれも行使価額修正条項付)を第三者割当で発行し、買取契約(コミット・イシュー)を締結する。既発の第58回・第66回・第67回新株予約権は取得・消却する。資金はブリンシドホビル(BCV)のアデノウイルス感染症グローバル第III相試験(80施設180例、EU申請は2028年下半期予定)等に約3年間充当。株価は終値73円の低位株で、行使価額修正条項付ワラントは需給の重石になりやすい。PTS気配は17時台時点で成立なし。当日売買代金0.3億円。",
            "sources": [
              {
                "label": "株探(開示PDF)",
                "url": "https://kabutan.jp/disclosures/pdf/20260817/140120260817522004/"
              },
              {
                "label": "株探 シンバイオ製薬",
                "url": "https://kabutan.jp/stock/?code=4582"
              }
            ]
          },
          {
            "code": "7532",
            "name": "パン・パシフィック・インターナショナルHD",
            "tag": "決算予定",
            "direction": "watch",
            "headline": "8/18の決算発表予定3社の主役。当日は-1.87%で終えたが夜間PTSは終値比+3.5%と強含み。",
            "detail": "8/18の決算発表予定は同社と北川精機(6327)、CREロジスティクスファンド(3487)の3社のみで、材料の供給が細るなか唯一の大型銘柄。8/17は909.1円(-1.87%)、売買代金69.0億円で終えたが、夜間PTSは941円(終値比+3.5%、18:11)と決算を前に強含んでいる。ただしPTSの薄い商いによる気配である可能性があり、発表時刻(引け後か場中か)は当方では確認できていないため未確認。決算発表前の水準変動は思惑によるもので、内容の裏付けはない点に留意。",
            "sources": [
              {
                "label": "株探 パン・パシフィックHD",
                "url": "https://kabutan.jp/stock/?code=7532"
              },
              {
                "label": "株探｜明日の株式相場に向けて(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170982"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "出来高急増",
            "direction": "up",
            "headline": "サンディスクへの市場評価好転に追随し+15.07%、売買代金はプライム全体の約32%。",
            "detail": "終値6万1,840円(+8,100円、+15.07%)、出来高4,858万3,900株・売買代金2兆8,420億円で、東証プライム売買代金約8兆9,500億円の約32%を1銘柄で占めた。約定回数17万6,950回で市場トップの活況。投資家向け説明会後のサンディスクに対する市場評価が好転して株価が戻すなか、キオクシアも後場に上げ幅を拡大し日経平均を押し上げた。安値5万4,580円→高値6万2,080円と日中で7,500円幅があり、値がさゆえシステマティックファンドの売買影響が大きい点に留意。夜間PTSは6万2,318円(+0.77%)。",
            "sources": [
              {
                "label": "株探｜明日の株式相場に向けて(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170982"
              },
              {
                "label": "株探 約定回数ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              }
            ]
          },
          {
            "code": "4392",
            "name": "FIG",
            "tag": "出来高急増",
            "direction": "watch",
            "headline": "新規材料は確認できず、半導体製造装置関連の需給人気で出来高1,667万株の乱高下。",
            "detail": "終値1,230円(+180円、+17.14%)、出来高1,666万5,100株・売買代金196.2億円で全市場の売買代金増加・約定回数の上位に浮上。始値1,050円→安値994円→高値1,279円→終値1,230円と日中値幅28%の荒い値動き。8/14にも半導体製造装置関連としてストップ高を付けており、株探の「前日に動いた銘柄」では「特に新規材料ないがリバウンド狙いの短期資金流入」と説明されている。会社発表の新規材料は不明で、純粋な需給・回転相場のため翌日の逆回転リスクが高い。夜間PTSは1,235円(+0.41%)。",
            "sources": [
              {
                "label": "株探 前日に動いた銘柄 part1(8月17日)",
                "url": "https://kabutan.jp/stock/news?code=4392&b=n202608170017"
              },
              {
                "label": "株探 FIG",
                "url": "https://kabutan.jp/stock/?code=4392"
              }
            ]
          },
          {
            "code": "6728",
            "name": "アルバック",
            "tag": "ストップ安",
            "direction": "down",
            "headline": "26年6月期営業益26%減・今期計画もコンセンサス未達でストップ安。",
            "detail": "終値7,870円(-1,500円、-16.01%)でストップ安、出来高239万7,400株・売買代金189.2億円。8/14大引け後の26年6月期決算は営業利益195.98億円(前期比26.1%減)、27年6月期は280億円(同42.9%増)見通しだが市場コンセンサスに届かず物足りないと受け止められた。半導体・電子部品製造装置は増収でもディスプレー・エネルギー関連装置が反動減となる見込み。比例配分の記載はなく場中に商いが成立してS安引けしており、翌朝は素直に寄りやすい。レーティング日報でも「弱気継続」に区分された。夜間PTSは7,870円(±0円)。",
            "sources": [
              {
                "label": "株探｜ストップ高／ストップ安 引け(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170784"
              },
              {
                "label": "株探｜アルバック ストップ安、今期計画をネガティブ視",
                "url": "https://kabutan.jp/stock/news?code=6728&b=n202608170726"
              }
            ]
          },
          {
            "code": "6951",
            "name": "日本電子",
            "tag": "急落",
            "direction": "down",
            "headline": "特定地域向け案件で輸出規制強化の影響を受け、4〜6月期は営業赤字に転落。",
            "detail": "終値7,425円(-1,422円、-16.07%)で続急落、出来高118万4,300株・売買代金88.8億円。特定地域向け案件が輸出規制強化の影響を受け、4〜6月期の営業損益が赤字に転落したことが売り材料。前日終値8,847円に対し始値7,692円と大きく窓を開けて始まり、安値7,381円まで下押しして戻りは鈍かった。値下がり率上位3位圏で、装置・計測系の決算失望売りとしてアルバックと同じ流れにある。8/17プランの売り目線(rank2)は寄り→引けで-3.47%とシナリオ通りの結果。",
            "sources": [
              {
                "label": "株探｜日電子は続急落、4〜6月期は営業赤字に転落",
                "url": "https://kabutan.jp/stock/news?code=6951&b=n202608170225"
              },
              {
                "label": "株探 値下がり率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              }
            ]
          },
          {
            "code": "3763",
            "name": "プロシップ",
            "tag": "急騰",
            "direction": "up",
            "headline": "新リース会計基準対応の需要を評価され+23.79%で値上がり率トップ。",
            "detail": "終値2,503円(+23.79%)で当日の値上がり率トップ、出来高25万100株・売買代金5.7億円。始値2,198円→安値2,141円→高値2,503円(=終値)の高値引けで、新リース会計基準への対応需要が評価された決算好感の動き。ただし売買代金5.7億円は流動性ルール(10億円)に届かず、板が薄いため寄り付きの成行が滑りやすい。PTS気配は成立なし。",
            "sources": [
              {
                "label": "株探｜明日の株式相場に向けて(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170982"
              },
              {
                "label": "株探 プロシップ",
                "url": "https://kabutan.jp/stock/?code=3763"
              }
            ]
          },
          {
            "code": "584A",
            "name": "LiNKX",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "27年6月期の営業益57%増計画、AXベースモダナイゼーション好調でストップ高。",
            "detail": "終値3,270円(+500円、+18.05%)でストップ高、出来高14万9,400株・売買代金4.8億円。8/14大引け後に開示した27年6月期計画が売上48.7%増・営業益56.8%増・最終益64.4%増と強く、自社ソリューションと保守運用の拡大に加え「AXcelerator」の本格展開が牽引する見通し。9時21分に高値3,270円(S高)を付けてそのまま引けまで維持し、比例配分ではなく場中に商いが成立しているタイプ。夜間PTSは3,614円(+10.5%、17:57)。ただし売買代金4.8億円で流動性ルールには届かない。",
            "sources": [
              {
                "label": "株探｜LiNKXがS高",
                "url": "https://kabutan.jp/stock/news?code=584A&b=n202608170226"
              },
              {
                "label": "株探｜動意株17日(大引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170757"
              }
            ]
          },
          {
            "code": "8995",
            "name": "誠建設工業",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "「副首都」大阪関連の思惑買いで2日連続ストップ高。",
            "detail": "終値1,980円(+400円、+25.32%)でストップ高、出来高71万3,900株・売買代金13.1億円。株探が8/15に配信した副首都誘致の関連銘柄特集で大阪の不動産・建設として名前が挙がっており、8/14に続き2日連続のS高。安値1,582円→高値1,980円と日中値幅25%の荒い動きで、10時30分にS高到達後は張り付いた。会社発表の新規材料は確認できずテーマ買い主導。売買代金は13.1億円で流動性ルールは満たすが、S高に張り付いたまま引けているため翌朝は特別気配で寄りが遅れるリスクがありプラン化は見送った。夜間PTSは2,325円(+17.4%)。",
            "sources": [
              {
                "label": "株探｜ストップ高／ストップ安 引け(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170784"
              },
              {
                "label": "株探｜「副首都」誘致レース関連銘柄特集",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608150358"
              }
            ]
          },
          {
            "code": "5010",
            "name": "日本精蝋",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "上期営業益3.3倍を受け通期営業利益予想を18億円→31億円へ大幅上方修正、ストップ高比例配分。",
            "detail": "終値326円(+80円、+32.52%)でストップ高、出来高18万5,700株・売買代金0.6億円。8/14大引け後に26年12月期第2四半期決算を発表、営業利益17.23億円(前年同期比3.3倍)と大幅増益で、中東情勢の緊迫化による原材料高に対しサーチャージ制度を導入した価格改定と在庫単価の上昇が利益を押し上げた。通期営業益を18億円→31億円へ引き上げ。ストップ高比例配分(翌朝の寄り遅れリスク)で、取引時間内に商いが成立せず19万7,800株の買い注文を残して引けた。夜間PTSは364.2円(+11.7%、18:13)。売買代金0.6億円と極端に薄くプラン化は不可。",
            "sources": [
              {
                "label": "株探｜ストップ高／ストップ安 引け(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170784"
              },
              {
                "label": "株探｜日精蝋がカイ気配スタート",
                "url": "https://kabutan.jp/stock/news?code=5010&b=n202608170154"
              }
            ]
          },
          {
            "code": "6045",
            "name": "レントラックス",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "第1四半期営業利益2.4倍で上期計画を大幅超過し、買い気配のままストップ高比例配分。",
            "detail": "終値2,092円(+400円、+23.64%)でストップ高、出来高3万1,800株・売買代金0.7億円。第1四半期の営業利益が前年同期比2.4倍となり上期計画を大幅に超過したことを評価した買いが朝方から集まり、11時台にはS高買い気配のまま張り付いた。みんかぶの「買い予想数上昇」5位にも顔を出す個人人気銘柄。ストップ高比例配分(翌朝の寄り遅れリスク)で、取引時間内に商いが成立せず4,600株の買い注文を残して引けた。夜間PTSは2,160円(+3.3%、17:57)。売買代金0.7億円でプラン化は不可。",
            "sources": [
              {
                "label": "株探｜ストップ高／ストップ安 引け(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170784"
              },
              {
                "label": "株探｜レントラクスがS高カイ気配",
                "url": "https://kabutan.jp/stock/news?code=6045&b=n202608170374"
              }
            ]
          },
          {
            "code": "9563",
            "name": "アトラステクノロジーズ",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "26年12月期の営業益予想を引き上げ、初配当実施も発表しストップ高比例配分。",
            "detail": "終値401円(+80円、+24.92%)でストップ高、出来高4万2,200株・売買代金0.2億円。26年12月期の営業利益予想引き上げと初配当実施の発表が中小型グロースの決算プレイ資金を呼び込み、10時台からS高買い気配となった。ストップ高比例配分(翌朝の寄り遅れリスク)で、取引時間内に商いが成立せず9,300株の買い注文を残して引けた。株価400円前後の低位株で値幅を取りやすい一方、板が極端に薄い。夜間PTSは418.5円(+4.4%、17:56)。",
            "sources": [
              {
                "label": "株探｜ストップ高／ストップ安 引け(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170784"
              },
              {
                "label": "株探｜アトラスTはS高カイ気配",
                "url": "https://kabutan.jp/stock/news?code=9563&b=n202608170353"
              }
            ]
          },
          {
            "code": "9344",
            "name": "アクシスコンサルティング",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "27年6月期の最終益73%増・6円増配計画を評価してストップ高、出来高はわずか5,700株。",
            "detail": "終値1,139円(+150円、+15.17%)でストップ高。27年6月期の最終利益73%増と6円増配の計画が好感され、寄りから一日中S高買い気配で値が付かなかった。出来高はわずか5,700株・約定回数1回・売買代金0.1億円で、実質的に大引けの板寄せだけが成立した格好。ストップ高比例配分(翌朝の寄り遅れリスク)で3,200株の買い注文を残して引けており、翌朝も気配スタートになりやすい。夜間PTSは1,410円(+23.8%、17:56)だが、8/17の同社の開示は13時のIRセミナー案内のみで決算以外の新規材料はなく、薄いPTSの気配値である点に留意。",
            "sources": [
              {
                "label": "株探｜ストップ高／ストップ安 引け(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170784"
              },
              {
                "label": "株探｜アクシスCがS高カイ気配",
                "url": "https://kabutan.jp/stock/news?code=9344&b=n202608170188"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "X話題",
            "direction": "up",
            "headline": "SNS言及数トップで「明日の注目」の常連だが、YouTubeでは反落警戒の切り口も出て方向感は不一致。",
            "detail": "Yahoo!リアルタイム検索経由のXで、@wolfmuratafan の「話題株ダイジェスト(2026/08/17)」で言及者35人の1位、@cologne_pop の「資金が集まる注目株」3位に入り、@trader27348036・@AAA2232rt・@nogi07nogi151 の「明日の注目銘柄」リストにも重複して登場した。X・YouTube双方で名前が重なる最重複銘柄。一方でYouTube動画のタイトルは「キオクシアとフジクラが崩壊招く」と警戒側の見方を示しており、方向感は一致していない。フォロワー数や発信者の実績は裏取りできず、S高やパフォーマンスの数値は個人の投稿ベースで未確認。当日は実績として+15.07%・売買代金2兆8,420億円。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「注目株」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%B3%A8%E7%9B%AE%E6%A0%AA"
              },
              {
                "label": "YouTube「チャートで見る明日の注目銘柄」",
                "url": "https://www.youtube.com/watch?v=Jsk5EcLPbsk"
              }
            ]
          },
          {
            "code": "5803",
            "name": "フジクラ",
            "tag": "X話題",
            "direction": "up",
            "headline": "電線・AI関連の主役として当日+7.29%、複数トレーダーが翌日も継続注目と発信。",
            "detail": "@k_koga555 は日経平均採用銘柄の値上がり上位として「5803 フジクラ(+7.29%)」を挙げ、@wolfmuratafan の話題株ダイジェストでも言及者11人で上位。@trader27348036 と @AAA2232rt の「明日の注目銘柄」リストにも重複して入っている。YouTubeでも「チャートで見る明日の注目銘柄」および「『電線御三家』にAIの追い風／フジクラ株価急落はなぜ起きた」の2本で取り上げられ、X・YouTubeで重複した銘柄。ただし前者の動画タイトルは「キオクシアとフジクラが崩壊招く」と反落警戒の切り口で、強気・弱気が混在した思惑レベルの情報。夜間PTSは6,066円(-0.20%)で追随買いは確認できていない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「注目株」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%B3%A8%E7%9B%AE%E6%A0%AA"
              },
              {
                "label": "YouTube「電線御三家にAIの追い風」",
                "url": "https://www.youtube.com/watch?v=0os6_LSDfz4"
              }
            ]
          },
          {
            "code": "5016",
            "name": "JX金属",
            "tag": "X話題",
            "direction": "up",
            "headline": "銅・半導体材料テーマで「明日の特選銘柄」に選ばれ、海外投資家の選別買い報道も重なる。",
            "detail": "@G_AM_ERA が「明日の注目銘柄として5016 JX金属を特選3銘柄に選定。銅・半導体材料・EV関連がテーマ」と投稿し、@Kai1202soccer も有力銘柄の第2位に挙げた。@nikkei(日本経済新聞アカウント)の「海外運用担当者、JX金属・サンリオを厳選買い」という記事投稿も同日13:14に流れており、個人発信とメディアの両方で名前が重なった形。ただし「特選」の根拠・発信者の実績は裏取りできておらず未確認。@Japannext_jp の夜間取引情報では小幅マイナス(PTS 3,980円)と出ており、翌日の寄り付き方向は一方向ではない。当日実績は4,000円(+5.68%)・売買代金677.5億円。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「JX金属」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=JX%E9%87%91%E5%B1%9E"
              },
              {
                "label": "Yahoo!リアルタイム検索「明日の注目銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "3103",
            "name": "ユニチカ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "出来高急増で個人の売買が集中、値動きの荒さと注意喚起への警戒が同時に語られる低位株。",
            "detail": "@wolfmuratafan の話題株ダイジェストで言及者10人、@trader27348036 の「明日の注目銘柄」リスト、@momoko_2026 のデイトレ収支報告(ユニチカ+45,000円と記載)など複数アカウントで重複して登場。@ayasotami は「買わない理由がまったくない日本株6選」の3位に挙げ「低株価で20倍になるポテンシャル」と書いているが、これは明確に思惑・宣伝の可能性がある発信で根拠は示されていない。逆に @kgbukabu は「出来高3200万株超え。そろそろ注意喚起きそかね」、@numa255 は空売りを踏まれた損失報告をしており、@kappa2759 は一部利確と書いている。当日実績は1,665円(+4.45%)だが安値1,576円→高値1,847円と日中値幅16%。売買代金965.8億円で流動性は十分だが高ボラティリティ前提の監視対象。8/14プランでは見送り(avoid)としたが結果は上昇でlose判定だった。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ユニチカ 株」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%A6%E3%83%8B%E3%83%81%E3%82%AB%20%E6%A0%AA"
              },
              {
                "label": "Yahoo!リアルタイム検索「デイトレ 銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%87%E3%82%A4%E3%83%88%E3%83%AC%20%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "5010",
            "name": "日本精蝋",
            "tag": "X話題",
            "direction": "up",
            "headline": "通期予想の大幅上方修正を受けたストップ高で、値上がり率トップとして翌日の初動に注目が集まる。",
            "detail": "@srs20170526 が11:20に「日本精蝋：26年12月期通期予想を大幅上方修正、ストップ高気配」と投稿し、@izanami_info の本日のストップ高11銘柄リスト、@ach_moeka の「5010 日精蝋(+32.52%)」にも重複して登場。@trader27348036 の「明日の注目銘柄」リストにも入っており、株探の8/17前場値上がり率ランキングでも上位。SNS・ニュース系サイトの双方で名前が重なっている。上方修正という材料自体は開示に基づくが、当日売買代金0.6億円・ストップ高比例配分で買い注文19万7,800株を残して引けており、翌朝は寄りが大きく遅れる可能性が高い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ストップ高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%B9%E3%83%88%E3%83%83%E3%83%97%E9%AB%98"
              },
              {
                "label": "株探 前場ランキング【値上がり率】(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170404"
              }
            ]
          },
          {
            "code": "6045",
            "name": "レントラックス",
            "tag": "X話題",
            "direction": "up",
            "headline": "1Q決算が好感されストップ高、保有者と決算分析勢の両方から継続性が語られている。",
            "detail": "@hirohxx1 が9:47に「1Qで上期計画超過、ストップ高気配」、@chichimal1040 が「1Q経常利益2.4倍・上期計画超過」と投稿し、@40shirouto・@seiyakabu1001 ら保有者も「決算が好感されストップ高」と書いている。@izanami_info のストップ高リストにも入り、株探の前場値上がり率ランキングでも上位でX内の複数アカウントとニュース系で重複。@3mix_investor は「収益構造が大きく変わっていて…株価大化けの可能性あるかもしれません」と述べているが、これは個人の見立てで裏付けはない。株価2,092円・+23.64%・経常利益2.4倍はいずれも開示・株探記事で確認できたが、売買代金0.7億円・比例配分で買い注文4,600株残しのためプラン化はできない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「レントラックス」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%AC%E3%83%B3%E3%83%88%E3%83%A9%E3%83%83%E3%82%AF%E3%82%B9"
              },
              {
                "label": "株探 前場ランキング【値上がり率】(8月17日)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608170404"
              }
            ]
          },
          {
            "code": "6613",
            "name": "QDレーザ",
            "tag": "YouTube言及",
            "direction": "watch",
            "headline": "半導体レーザーの低位小型株としてX・YouTubeの翌日注目リストに重複登場。",
            "detail": "YouTube動画「チャートで見る明日の注目銘柄」のタイトルに掲げられた銘柄の一つで、Xでも @AAA2232rt が整理した6銘柄リストに含まれ、@momoko_2026 は当日のデイトレ収支で「QDレーザ+18,000円」と報告していた。X・YouTubeの2系統で名前が重なっているが、いずれも個別の材料開示ではなくチャート形状や値動きの良さを理由にした言及に見え、思惑レベルの情報。収支の金額は投稿者の自己申告で未確認。当日実績は2,083円(+15.34%)・売買代金111.5億円で流動性はあるが、始値=当日安値1,830円→高値2,129円と一方向に上げた後の水準であり、材料の裏付けがない点でプランには入れていない。",
            "sources": [
              {
                "label": "YouTube「チャートで見る明日の注目銘柄」",
                "url": "https://www.youtube.com/watch?v=Jsk5EcLPbsk"
              },
              {
                "label": "Yahoo!リアルタイム検索「明日の注目銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "6976",
            "name": "太陽誘電",
            "tag": "YouTube言及",
            "direction": "watch",
            "headline": "電子部品・AI関連の一角として注目リストに並ぶが、当日は損失報告も出ており見方が噛み合わない。",
            "detail": "YouTube動画「チャートで見る明日の注目銘柄」に挙げられ、Xでも @AAA2232rt の6銘柄リストに含まれていた。株探の「決算プラス・インパクト銘柄」特集やSBI証券の「大幅増益期待8銘柄」記事でも名前が出ており複数系統で重複。ただし @Jusmine_0419 は「太陽誘電で-85,930円」と当日の損失を報告しており、@wolfmuratafan の話題株ダイジェストのような人気上位には入っていない。当日は11,295円(+2.54%)の高値引けだが安値10,545円からの戻りで日中値幅は7%。損益額や増益期待の数値は未確認で、翌日は半導体・電子部品セクター全体の流れ次第の監視枠と見るのが妥当。",
            "sources": [
              {
                "label": "YouTube「チャートで見る明日の注目銘柄」",
                "url": "https://www.youtube.com/watch?v=Jsk5EcLPbsk"
              },
              {
                "label": "株探 決算プラス・インパクト銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608150340"
              }
            ]
          }
        ]
      }
    ],
    "results": {
      "note": "8/18は日経平均が-1,759円(-2.54%)と6営業日ぶりに急落した日で、プラン5件は9:30時点・大引けとも2勝3敗。最大の教訓は「寄り後30分は強く、そこから総崩れ」という一日だったこと——買いプランのフジクラ(+4.02%)とJX金属(+1.38%)は9:30時点では両方とも勝ちだったが、大引けではそれぞれ-3.25%・-6.29%と完全に反転し、2つの物差しで判定が逆転した。下げの主因は米国株ではなく国内長期金利(一時2.945%と30年ぶり高水準)で、朝の時点でこのリスクを織り込めていなかった。一方、悪決算の戻り売りを狙ったアルバックの売りプランは9:30時点では踏み上げられて負けだったが大引けでは-2.10%と勝ちになり、逆に忍耐が報われた形。キオクシアの見送り判断は大引け-6.31%で正解だったものの9:30時点では+1.52%とプラス圏で、FIGの見送りは+10.42%と2日連続で完全に外した——材料の新規性がなくても需給と空売り買い戻しだけで大きく走る銘柄を「材料なし＝見送り」で片付けたのは反省点。",
      "items": [
        {
          "rank": 1,
          "code": "5803",
          "name": "フジクラ",
          "side": "buy",
          "open": "6,100",
          "p30": "6,345",
          "close": "5,902",
          "gap": "+0.36%",
          "oc30": 4.02,
          "verdict30": "win",
          "oc": -3.25,
          "verdict": "lose",
          "note": "寄り値維持を条件にした買い目線は9:44の高値6,433円まで通用し9:30時点は+4.02%と成功したが、その後は金利上昇を嫌気したAI・半導体売りに巻き込まれ安値5,872円まで崩れて大引け-3.25%。典型的な寄り天で、利益確定を先送りした場合は往復の展開だった。"
        },
        {
          "rank": 2,
          "code": "6728",
          "name": "アルバック",
          "side": "sell",
          "open": "7,985",
          "p30": "8,202",
          "close": "7,817",
          "gap": "+1.46%",
          "oc30": 2.72,
          "verdict30": "lose",
          "oc": -2.1,
          "verdict": "win",
          "note": "決算失望後の戻り売りシナリオは朝方に高値8,209円まで踏み上げられ9:30時点は+2.72%と一旦失敗に見えたが、午後は指数の下げに連れて売り直され大引け-2.10%と想定通りに着地。無効化ラインの置き方次第で結果が真逆になる典型例。"
        },
        {
          "rank": 3,
          "code": "5016",
          "name": "JX金属",
          "side": "buy",
          "open": "4,070",
          "p30": "4,126",
          "close": "3,814",
          "gap": "+1.75%",
          "oc30": 1.38,
          "verdict30": "win",
          "oc": -6.29,
          "verdict": "lose",
          "note": "4,000円維持を条件とした買い目線は9:30時点で+1.38%と機能していたが、高値4,135円をつけた後は失速し安値引けの3,814円で大引け-6.29%。非鉄セクター全体が-2.11%と売られ、条件としていた4,000円割れが撤退シグナルとして正しく機能した形。"
        },
        {
          "rank": 4,
          "code": "285A",
          "name": "キオクシアホールディングス",
          "side": "avoid",
          "open": "61,000",
          "p30": "61,930",
          "close": "57,150",
          "gap": "-1.36%",
          "oc30": 1.52,
          "verdict30": "lose",
          "oc": -6.31,
          "verdict": "win",
          "note": "売買代金の一極集中と過熱を理由にした見送り判断は、9:30時点では+1.52%とプラス圏で見送り失敗だったが、日中値幅6,720円(約11%)の荒い値動きの末に大引け-6.31%となり結果的に正解。約定回数222,574回と市場最大の売買集中が続いており、判断自体の方向性は妥当だった。"
        },
        {
          "rank": 5,
          "code": "4392",
          "name": "FIG",
          "side": "avoid",
          "open": "1,200",
          "p30": "1,289",
          "close": "1,325",
          "gap": "-2.44%",
          "oc30": 7.42,
          "verdict30": "lose",
          "oc": 10.42,
          "verdict": "lose",
          "note": "材料なき需給相場・2日目の逆回転を警戒した見送りは完全な誤り。日経平均が-2.54%の日に逆行高して大引け+10.42%、売買代金273億円・約定回数48,746回と商いも伴っており、空売り買い戻しを伴うモメンタムを過小評価した。"
        }
      ]
    }
  },
  {
    "date": "2026-08-14",
    "targetDate": "2026-08-17",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8/14(金)の東京市場は、前日の米株高と8月限マイナーSQ通過を追い風に大幅高で始まり、日経平均は前日比405円21銭高(+0.59%)の6万8,713円80銭と4日続伸して引けた。寄り付き直後の9時39分に6万9,608円24銭まで買われ約1カ月ぶりに6万9,000円台を回復したが、後場は週末の持ち高調整売りと日銀の9月追加利上げ観測が重しとなり、14時09分の6万8,471円15銭まで押し戻されて上げ幅を4分の1以下に縮小している。8月限SQ値は6万9,702円13銭と日中高値を上回り、いわゆる「幻のSQ」となった。TOPIXは21.16ポイント高の4,197.20と8連騰で連日の史上最高値を更新し、一時は初の4,200台(高値4,220.31)に乗せている。指数の主役がAI・半導体一極から任天堂・ソニーG・バンダイナムコなどゲーム/エンタメや海運・自動車へ広がったのが特徴で、業種別は33業種中19業種が上昇、その他製品が+5.12%で上昇率トップ。プライム売買代金は10兆3,156億円と厚く、値上がり1,124(全体の約7割)・値下がり401。グロース250も758.00(+2.01%)と大幅反発し、中小型株にも資金が回った。決算発表は本日でほぼ一巡し、引け後にシチズン時計の上方修正・日本電子の赤字転落など好悪材料が集中している。【8/17朝7時更新】週末の米国市場は主要3指数そろって反落したが下げ幅は0.2〜0.3%と限定的で、CME日経225先物(円建て)は68,715円と大取終値比+25円のほぼ変わらず。ドル円も159円35銭と横ばい圏で、外部環境からのギャップ要因は小さい。",
      "points": [
        {
          "label": "日経平均",
          "value": "68,713.80円 (+405.21 / +0.59%) 4日続伸",
          "note": "始値68,811.17円→高値69,608.24円(9:39)→安値68,471.15円(14:09)。出来高24億4,922万株。寄与度上位はアドバンテスト+224円、ソフトバンクG+132円、キオクシア+46円、ソニーG+36円、ネクソン+34円(ストップ高+19.85%)。マイナス寄与はイビデン-52円、東京エレクトロン-34円、リクルート-34円、トレンドマイクロ-34円(ストップ安-14.60%)。"
        },
        {
          "label": "TOPIX",
          "value": "4,197.20 (+21.16 / +0.51%) 8連騰・史上最高値更新",
          "note": "始値4,181.44→高値4,220.31(9:39、初の4,200台)→安値4,177.03。業種別は上昇19・下落14で、その他製品+5.12%、海運+3.20%、鉱業+2.21%、情報通信+2.16%が上位。医薬品・証券・サービス・非鉄金属が下落。日経平均を上回る強さで、AI・半導体相場から物色の裾野が広がっている。"
        },
        {
          "label": "グロース250",
          "value": "758.00 (+14.90 / +2.01%) 反発",
          "note": "始値742.86→高値763.27(11:22)→安値742.69。前日の-0.35%から大きく切り返し、8月4日以降の上昇トレンドを再開した。主力株高を受けたセクターローテーションで中小型・新興株にも買いが波及している。"
        },
        {
          "label": "NYダウ(前週末8/14)",
          "value": "53,732.41ドル (-107.58 / -0.20%) 反落",
          "note": "朝7時時点の確定値。寄り前の米7月小売売上高が前月比-0.6%と2025年5月以来の大幅減(予想+0.1%増)、8月ミシガン大消費者マインド指数速報も51.0(予想54.2・前月55.2)と大きく下振れ、個人消費と景気減速への懸念が浮上して終日軟調。S&P500は7,785.76(-13.23 / -0.17%)。米10年債利回りは4.693%(+0.054)と上昇、VIXは14.25(-0.38)と低位安定。"
        },
        {
          "label": "ナスダック(前週末8/14)",
          "value": "26,729.16 (-73.87 / -0.28%) 反落",
          "note": "朝7時時点の確定値。SOX指数は12,417.05(-38.95 / -0.31%)と小幅安で、好決算を発表したアプライド・マテリアルズにも売りが先行するなど半導体関連は上値が重い。今週26日のエヌビディア決算と27〜29日ジャクソンホール会合を控え様子見ムード。原油(WTI)は中東情勢を背景に82.40ドル(+1.15)と続伸。"
        },
        {
          "label": "CME日経先物(8/14)",
          "value": "円建て68,715円 (大取終値比+25円) ／ ドル建て68,735円 (+45円)",
          "note": "朝7時時点。大阪ナイト・セッション終値は68,720円(日中終値比+30円)で、CME・大阪ともに前週末終値近辺。日経平均現物の8/14終値68,713.80円ともほぼ同水準で、寄り付きは大きなギャップを伴わないフラットなスタートが想定される。米国株安をこなしている一方、上値追いの勢いも織り込まれていない。"
        },
        {
          "label": "ドル円",
          "value": "1ドル=159円35銭 (-0.17銭 / -0.11%)",
          "note": "8/17午前6時59分時点。8/14のNY終値は159円32銭(高値159.53/安値158.60)、ユーロ円は184円33銭。米指標の下振れで米金利先高観は後退したが、159円台後半では為替介入への警戒がくすぶる。週末には「政府が日銀の早期利上げを支持」との報道が伝わり、9月17〜18日の日銀会合での利上げ観測が意識されている点は円安メリット銘柄には逆風。"
        },
        {
          "label": "8月限SQ値",
          "value": "69,702.13円（幻のSQ）",
          "note": "日中高値69,608.24円を上回ったため、8月限SQ値には一度もタッチしない「幻のSQ」となった。この水準は当面の上値抵抗として意識されやすい。"
        }
      ],
      "outlook": "【8/17朝7時更新】CME日経225先物は円建て68,715円で大取終値比+25円、ドル円も159円35銭と横ばい圏のため、寄り付きはフラット〜小幅高でのスタートが基本線。前週末の米国市場は反落したが下げ幅は0.2〜0.3%と小さく、日経平均が先週1週間で3,107円(+4.7%)上昇した後としては消化しやすい。当面の焦点は8時50分発表の4〜6月期GDP(1次速報)で、市場予想は前期比年率+2.1〜2.2%と3四半期連続のプラス成長。堅調なら中東情勢の影響は限定的との見方が強まり、決算一巡で手掛かり難のなか非AI・内需系に資金が向かいやすい。11時の中国7月鉱工業生産・小売売上高、21時30分の米8月NY連銀製造業景気指数も控える。上値は8月限SQ値6万9,702円13銭が引き続き意識ラインで、下押し要因は(1)米国とイランの戦闘終結交渉の期限が本日8/17に設定されており原油高・地政学リスクが顕在化しうること、(2)週末に「政府が日銀の早期利上げを支持」との報道が出て9月会合での利上げ観測が浮上し、円安メリット銘柄には逆風となりうること。半導体は26日エヌビディア決算と27〜29日ジャクソンホール会合を控え様子見になりやすく、決算が一巡した本日は8/14引け後に数値が出た個別銘柄の初動が主戦場になりそうだ。本日の決算発表はビルファンド、Jプライム、三井不商業など6社と少ない。",
      "sources": [
        {
          "label": "株探 日経平均(0000) 基本情報",
          "url": "https://kabutan.jp/stock/?code=0000"
        },
        {
          "label": "株探 TOPIX(0010) 業種別騰落",
          "url": "https://kabutan.jp/stock/?code=0010"
        },
        {
          "label": "株探 東証グロース市場250指数(0012)",
          "url": "https://kabutan.jp/stock/?code=0012"
        },
        {
          "label": "株探 来週の株式相場に向けて＝TOPIX最高値を邁進",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608141292"
        },
        {
          "label": "日本経済新聞 東証大引け 日経平均が4日続伸",
          "url": "https://www.nikkei.com/article/DGXZQOFL143YC0U6A810C2000000/"
        },
        {
          "label": "Yahoo!ファイナンス 8月限は「幻のSQ」に",
          "url": "https://finance.yahoo.co.jp/news/detail/7ef89c9d9242bac003dc0f8828fa4b8e22df7623"
        },
        {
          "label": "株探 日銀為替市況 午後5時時点",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608141294"
        },
        {
          "label": "株探 本日のストップ高／ストップ安(8月14日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608141088"
        },
        {
          "label": "株探 シカゴ日経平均先物 大取終値比25円高(8月14日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170013"
        },
        {
          "label": "株探 14日のNY市場は反落",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170014"
        },
        {
          "label": "株探 本日の注目スケジュール(8月17日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608170011"
        },
        {
          "label": "みんかぶFX 8月14日の為替四本値",
          "url": "https://fx.minkabu.jp/news/376198"
        }
      ]
    },
    "themes": [
      "4〜6月期決算プレイ（最終盤のサプライズ決算・上方修正）",
      "株主還元強化（特別配当・大幅増配・自社株買い）",
      "ゲーム／エンタメ（その他製品が業種上昇率トップ+5.12%）",
      "AI・半導体（キオクシア・アドバンテスト）",
      "SaaS・医療ヘルスケアDX",
      "低位材料株の需給相場（ユニチカ・ミナトHD）"
    ],
    "prices": {
      "3103": {
        "close": "1,594",
        "change": "+18.07%",
        "turnover": "689.2億円"
      },
      "3633": {
        "close": "2,200",
        "change": "+22.22%",
        "turnover": "0.9億円"
      },
      "3659": {
        "close": "3,022.0",
        "change": "+19.85%",
        "turnover": "23.8億円"
      },
      "3660": {
        "close": "517",
        "change": "+18.31%",
        "turnover": "14.5億円"
      },
      "3844": {
        "close": "1,472",
        "change": "+1.73%",
        "turnover": "4.4億円"
      },
      "3895": {
        "close": "569",
        "change": "+16.36%",
        "turnover": "3.3億円"
      },
      "4180": {
        "close": "1,132",
        "change": "+15.27%",
        "turnover": "6.5億円"
      },
      "4251": {
        "close": "1,309",
        "change": "-0.23%",
        "turnover": "1.6億円"
      },
      "4480": {
        "close": "2,677",
        "change": "+22.97%",
        "turnover": "23.3億円"
      },
      "4704": {
        "close": "5,851",
        "change": "-14.60%",
        "turnover": "18.2億円"
      },
      "5074": {
        "close": "649",
        "change": "-18.77%",
        "turnover": "18.3億円"
      },
      "6036": {
        "close": "2,958",
        "change": "+0.03%",
        "turnover": "5.1億円"
      },
      "6071": {
        "close": "841",
        "change": "-1.87%",
        "turnover": "2.9億円"
      },
      "6361": {
        "close": "5,860",
        "change": "-0.78%",
        "turnover": "207.2億円"
      },
      "6513": {
        "close": "1,376",
        "change": "+27.88%",
        "turnover": "6.9億円"
      },
      "6627": {
        "close": "12,840",
        "change": "+7.00%",
        "turnover": "36.7億円"
      },
      "6728": {
        "close": "9,370",
        "change": "-0.36%",
        "turnover": "57.3億円"
      },
      "6862": {
        "close": "3,800",
        "change": "+10.14%",
        "turnover": "137.8億円"
      },
      "6951": {
        "close": "8,847",
        "change": "-1.72%",
        "turnover": "59.1億円"
      },
      "7747": {
        "close": "3,874",
        "change": "-0.97%",
        "turnover": "48.4億円"
      },
      "7762": {
        "close": "2,751",
        "change": "+3.00%",
        "turnover": "88.8億円"
      },
      "7936": {
        "close": "5,281",
        "change": "+10.81%",
        "turnover": "1,355.0億円"
      },
      "285A": {
        "close": "53,740",
        "change": "+3.75%",
        "turnover": "24,500.3億円"
      },
      "150A": {
        "close": "619",
        "change": "+19.27%",
        "turnover": "0.1億円"
      }
    },
    "plans": {
      "note": "8/17(月)は決算発表がほぼ一巡し、朝方の4〜6月期GDP(1次速報)と米8月NY連銀製造業景気指数が前場の方向感を左右する。地合い自体はTOPIX8連騰・日経4日続伸と強く、上値は8月限SQ値6万9,702円が意識される一方、日銀の9月追加利上げ観測が上げを抑える構図。お盆で参加者が細るため、指数を追うより8/14引け後の決算で明確な数値が出た個別に絞るほうが分がある。本日の答え合わせでは上位2銘柄(ネクソン・トレンドマイクロ)がいずれもストップ高／ストップ安の比例配分となり、シナリオの当否以前に売買が成立しなかった。この反省から、今回は「引け後に決算数値が確定していて、かつ当日ストップ配分になっていない＝翌朝すんなり寄る」銘柄だけをプラン化し、寄り遅れが濃厚なネクソンは意図的に見送り側へ回している。週明けは決算一巡後の閑散相場になりやすく、ポジションを引っ張らず日中で完結させる前提で見るのが無難。【8/17朝7時更新】CME先物は大取終値比+25円・ドル円159円35銭とほぼ横ばいで、指数のギャップは小さくプラン銘柄の個別材料がそのまま効きやすい寄り付きになりそう。夜間PTSは金曜夕方の値からさらに一段動いており、シチズン2,975円(+8.14%)・朝日インテック4,190円(+8.16%、高値引け)と買い方向の2銘柄は勢いを保った一方、日本電子は7,750円(-12.40%)とさらに売られた。荏原はPTS安値5,350円から5,450円(-7.00%)まで下げ渋っており、売り目線の根拠はやや弱まっている。8時50分のGDP1次速報の結果と、本日が期限とされる米イラン交渉の行方には注意。",
      "items": [
        {
          "rank": 1,
          "code": "7762",
          "name": "シチズン時計",
          "side": "buy",
          "stance": "通期16%上方修正・22期ぶり最高益のGU後の値持ち確認",
          "confidence": "高",
          "confidenceScore": 72,
          "basis": "通期経常を375億円→435億円へ16.0%上方修正し一転13.1%増益・22期ぶり最高益 × 年間配当47円→53円へ増額 × PTS2,960円(+7.60%)で上値追い × 当日売買代金88.8億円とプライム大型で流動性十分 × 当日は既に+3.00%と決算前から素直に買われている",
          "scenario": "8/14大引け後に27年3月期1Q(4〜6月)の連結経常利益が前年同期比90.8%増の117億円と発表され、通期経常予想を従来375億円→435億円(前期384億円)へ16.0%上方修正した。前期比13.1%増益へ転じ、22期ぶりの過去最高益更新見通しとなる。上期経常も175億円→225億円へ28.6%増額、年間配当は47円→53円へ引き上げられた。1Qの売上営業利益率が6.2%→10.1%と大幅改善しており数値の裏付けは明確。夜間PTSは2,960円と東証終値2,751円比+7.60%で買われている。ストップ高配分ではなく通常の板で引けているため翌朝は素直に寄ると考えられ、GUで寄ったあと寄り値を維持できるかを見るのが基本シナリオ。【8/17朝7時更新】夜間PTSは最終気配2,975円(+8.14%、00:16)まで水準を切り上げ、PTS高値2,980円・VWAP2,944円・出来高21,800株。株探の朝配信「本日注目すべき【好決算】銘柄」でも筆頭に掲載された。一方で会社側が上方修正の要因の一つに想定為替レートの円安方向への見直しを挙げているため、週末に伝わった「政府が日銀の早期利上げを支持」との報道(＝円高観測)は前提を弱める材料になりうる。SNSでも「上方修正＋増配」と好感する声が多い半面、「すでに上げているので事実売りもあり得る」との慎重な見方が混在している。",
          "entry": "PTS水準(2,950円前後)を目安に寄り値を確認し、寄り後30分で寄り値を割り込まず高値を切り上げる形になった場合に限って追随を検討する形。寄り直後に高値をつけて失速する寄り天なら手を出さない。",
          "invalidation": "寄り値を明確に下回って推移した場合、または前場中に当日安値を更新した場合は無効。",
          "risk": "上方修正の織り込みは寄り付きで大半が進むため、+7%規模のGUで寄ると寄り天になりやすい。決算一巡後の閑散地合いで大型株の値幅が出にくい点、8/17朝のGDP1次速報が下振れた場合に内需系全体が売られる点もリスク。時計・精密は為替感応度が高く、円高方向に振れると上値が重くなる。"
        },
        {
          "rank": 2,
          "code": "6951",
          "name": "日本電子",
          "side": "sell",
          "stance": "1Q経常赤字転落・GD後の戻り売り目線",
          "confidence": "中",
          "confidenceScore": 68,
          "basis": "1Q連結経常が13.6億円の赤字転落(前年同期は57.8億円の黒字) × 売上営業利益率が14.4%→-8.0%へ急悪化 × PTS7,800円前後(-11.8%)で今回調べた中で最大級の下げ × 当日売買代金59.1億円・時価総額4,559億円のプライム銘柄で流動性十分",
          "scenario": "8/14大引け後発表の27年3月期1Q(4〜6月)で連結経常損益が13.6億円の赤字となり、前年同期の57.8億円の黒字から急転した。売上営業損益率も前年同期14.4%→-8.0%へ急悪化しており、電子顕微鏡大手の主力事業の失速が数値で確認できる形。夜間PTSは7,800円前後と東証終値8,847円比-11.8%まで売られている。8/13の答え合わせでもDMG森精機・Finatextの悪材料銘柄がGD後にさらに下値を切り下げており、当日開示の悪材料はGD一巡後も戻りが鈍い傾向があった。GDで寄ったあとの戻りが前日終値に届かないなら売り目線を継続するのが基本シナリオ。【8/17朝7時更新】夜間PTSは最終気配7,750円(-12.40%、23:45)と金曜夕方の7,800円前後からさらに水準を切り下げ、PTS安値7,701円・VWAP7,767円。ただしPTS出来高は2,300株と極端に薄く、値そのものの信頼度は高くない。株探の【明日の好悪材料】でも悪材料側に区分されている。前週末の米SOX指数が-0.31%と上値の重い動きで、半導体・計測関連のセンチメントも支援材料にはなりにくい。SNS上では『産業機器事業が輸出規制の影響で大幅減』『理科学・計測機器も中国向け免税制度の遅延で減少』との解説が流れているが、株探記事では裏取りできておらず未確認の情報として扱う。",
          "entry": "GD後の寄り値を確認し、寄り後30分で高値を切り下げて前日終値8,847円を回復できない形なら戻り売り目線を継続する形。",
          "invalidation": "寄り後に前日終値8,847円を回復して定着した場合、または会社側から自社株買い等の追加開示が出た場合は無効。",
          "risk": "-12%規模のGDは寄り付きで相当程度織り込まれるため、寄り底から買い戻しが入って踏み上げられる可能性がある。地合いがTOPIX8連騰と強い局面で個別の悪材料株を売り目線で見ることになる点も逆風。1Q単独の赤字で通期計画は据え置かれており、期ずれ要因と受け止められれば下げが続かない。"
        },
        {
          "rank": 3,
          "code": "7747",
          "name": "朝日インテック",
          "side": "buy",
          "stance": "6期連続最高益・4Q急加速のGU後の値持ち確認",
          "confidence": "中",
          "confidenceScore": 67,
          "basis": "中計上方修正(30年6月期営業利益504億円→680億円) × 脳動脈瘤内閉塞デバイスの国内独占販売契約 × 26年6月期経常が前の期比52.8%増の451億円で着地 × 27年6月期も16.4%増の526億円で6期連続最高益・7期連続増収増益 × 4Q単独経常が前年同期比2.0倍の79.7億円、売上営業利益率15.5%→21.1%と足元が加速 × 前期配当46.1円→48.24円へ増額・今期49.91円へ増配 × PTS4,170円(+7.64%) × 当日売買代金48.4億円・時価総額約1兆円",
          "scenario": "8/14大引け後の本決算で26年6月期経常が前の期比52.8%増の451億円、27年6月期も前期比16.4%増の526億円と6期連続の過去最高益見通しが示された。特に4Q単独の経常が前年同期比2.0倍・売上営業利益率が15.5%→21.1%と足元で加速している点が数値として明確で、通期計画の裏付けになる。配当も前期・今期ともに増額。当日は-0.97%と決算前に売られていたため、PTS+7.64%は織り込み不足からの素直な買い戻しと見られる。GUで寄ったあと寄り値を維持できるかを見るのが基本シナリオ。【8/17朝7時更新】夜間PTSは最終気配4,190円(+8.16%、23:57)と高値引けの形で終了し、PTS安値3,980円から一貫して切り上がった(出来高11,800株・VWAP4,126円)。さらに8/14の同時開示に決算・増配以外の材料が2件あることが判明した: (1)脳動脈瘤内閉塞デバイスの日本市場における独占販売契約の締結、(2)中期経営計画『Building the Future 2030』の上方修正で30年6月期の営業利益目標を従来504億円→680億円へ引き上げ。単発の決算サプライズにとどまらず中長期の目線が引き上がる開示が重なっており、材料の厚みは金曜夕方時点の想定より増している。株探の朝配信「本日注目すべき【好決算】銘柄」にも掲載された。",
          "entry": "PTS水準(4,170円前後)を目安に寄り値を確認し、寄り後30分で寄り値を維持して高値を切り上げる形になった場合に限って追随を検討する形。大幅GUで寄って即失速する形なら見送る。",
          "invalidation": "寄り値を明確に割り込んで戻せない場合、または前日終値3,874円方向へ押し戻された場合は無効。",
          "risk": "時価総額1兆円規模の医療機器株で値動きは重く、GUで寄ったあとの日中の値幅が小さくなりやすい。医薬品セクターは8/14に業種別で下落しており、ヘルスケア全体の地合いは強くない。海外売上比率が高く円高方向への振れに弱い点、6月期決算で本決算プレイが一巡すると手掛かり難になる点もリスク。"
        },
        {
          "rank": 4,
          "code": "6361",
          "name": "荏原製作所",
          "side": "sell",
          "stance": "進捗率未達・GD後の戻り売り目線",
          "confidence": "中",
          "confidenceScore": 57,
          "basis": "上期最終益335億円(+7.1%)ながら通期進捗率33.7%と5年平均38.0%を下回る × 2Q単独は最終益152億円(-1.9%)と減益転換、売上営業利益率11.6%→9.8% × PTS5,350円(-8.70%)で日経平均構成銘柄の下落率1位 × 当日売買代金207.2億円と今回のプラン銘柄で最大の流動性",
          "scenario": "8/14大引け後のIFRS決算で26年12月期上期(1〜6月)の最終利益は前年同期比7.1%増の335億円と増益だったが、通期計画995億円に対する進捗率が33.7%と5年平均38.0%を下回った。2Q単独では最終益が前年同期比1.9%減と減益に転じ、売上営業利益率も11.6%→9.8%へ低下している。下期は前年同期比45.6%増の659億円が必要な計算でハードルが高く、夜間PTSは5,350円と終値比-8.70%まで売られて日経平均構成銘柄の値下がり率1位となった。GDで寄ったあとの戻りが前日終値に届かないなら売り目線を継続するのが基本シナリオ。【8/17朝7時更新】ただし夜間PTSはその後下げ渋り、最終気配5,450円(-7.00%、23:58)・PTS高値5,500円・VWAP5,398円と、安値5,350円から100円戻して終えている(出来高31,800株)。売り一巡感が出ている点は戻り売りシナリオの逆風で、金曜夕方時点より根拠はやや弱まった。SNSでも見方が割れており、ポジティブ側は『精密・電子セグメントの受注が好調でCMP装置受注は前年比約2倍』、ネガティブ側は『受注の強さに対し売上・利益ガイダンスが物足りない』『エネルギー事業の営業赤字が全社利益を圧迫』との指摘。なお受注数値や通期上方修正に関する書き込みは株探記事で裏取りできず未確認。信用倍率13.41倍(8/7時点)と買い長で戻り売り圧力が残る点は売り目線を支える材料。",
          "entry": "GD後の寄り値を確認し、寄り後30分で高値を切り下げて前日終値5,860円を回復できない形なら戻り売り目線を継続する形。",
          "invalidation": "寄り後に前日終値5,860円を回復して定着した場合は進捗率懸念が織り込み済みと判断して無効。",
          "risk": "会社側は通期計画を据え置いており、下方修正のような明確な悪材料ではない。「進捗率が5年平均を下回った」という相対的な材料にとどまるため、GD後に押し目買いが入りやすい。半導体・AI向け設備投資というテーマ性が意識されて買い戻される可能性もあり、日経平均構成の大型株で機関投資家のリバランス需給にも左右される。"
        },
        {
          "rank": 5,
          "code": "3659",
          "name": "ネクソン",
          "side": "avoid",
          "stance": "3日連続の寄り遅れ懸念・特別気配リスクで見送り",
          "confidence": "低",
          "confidenceScore": 30,
          "basis": "8/14はストップ高買い気配のまま約定回数1回・79万2,800株の買い注文を残して大引け比例配分 × PTS3,640円(+20.45%)とさらに上値を追い、翌朝も特別気配スタートの公算 × 本日の答え合わせで同銘柄は「方向は当たったが寄りで売買が成立せず執行不能」だった",
          "scenario": "年間配当を60円→475円へ415円増額(9月末の特別配当415円)する発表を受けて8/14はストップ高となったが、取引時間内に商いが成立せず、約定回数1回・買い注文79万2,800株を残したまま大引けの比例配分で3,022円(+19.85%)の一本値となった。夜間PTSは3,640円と東証終値比+20.45%までさらに買われており、8/17も特別気配から始まって寄り付きが大きく遅れる可能性が高い。方向性そのものは強気で見られるが、寄りで値がつかない銘柄は成行が滑るうえ、値がついた時点が既に高値になりやすい。実際に本日の答え合わせでも同銘柄は寄り→引けの値幅がゼロで、プランとして執行できなかった。寄り付きから取りにいく場面ではないというのが基本シナリオ。【8/17朝7時更新】夜間PTSは出来高689,900株・売買代金25.14億円と厚い商いが成立し、東証と違って値がついた。ただし内容は寄り天型で、PTS高値3,722円(17:00)から失速して最終気配3,580円(+18.46%、00:45)。PTSで大きな商いがついたこと自体は8/17の東証でも寄り付きで板が成立しやすくなった可能性を示すが、東証にはストップ高で残った79万株の買い注文があり特別気配スタートのリスクは残る。信用倍率は29.16倍(8/7時点)と極端な買い長で、SNSでは『空売りの新規売却停止』『貸株手数料が高額』といった需給逼迫の書き込みもみられる。方向性の強さと執行の難しさが同居する状態で、見送り判断は維持する。",
          "entry": "8/17の寄り付きでの新規参加は見送り。特別気配が解消して通常の板で値がつき、出来高を伴って寄り値を維持するのを確認できた場合に限って検討する形。",
          "invalidation": "寄り付きで比例配分にならず通常約定で寄って板が厚く残った場合は、見送り判断を再考する。",
          "risk": "見送った場合、権利取りの思惑で連続ストップ高となり大きな取りこぼしになるリスクがある。逆に飛び付いた場合は、権利確定が12月期末で4カ月以上先であること、2Q単独の売上営業利益率が31.7%→25.8%へ低下しQ3も減益見通しとされていることから、還元インパクトが一巡した後の反落が急になりうる。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "7762",
            "name": "シチズン時計",
            "tag": "上方修正",
            "direction": "up",
            "headline": "通期経常を16%上方修正し一転増益、22期ぶり過去最高益へ。年間配当も53円に増額。",
            "detail": "8/14大引け後(15:30)発表。27年3月期1Q(4〜6月)連結経常利益は前年同期比90.8%増の117億円。通期経常を従来375億円→435億円(前期384億円)へ16.0%上方修正し、一転13.1%増益・22期ぶり最高益更新の見通しとなった。上期経常も175億円→225億円へ28.6%増額。年間配当は47円→53円(上期・下期各25円→26.5円)。1Qの売上営業利益率は6.2%→10.1%と大幅改善。夜間PTSは2,960円(終値2,751円比+7.60%)。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140106"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=7762"
              }
            ]
          },
          {
            "code": "7747",
            "name": "朝日インテック",
            "tag": "大幅増益・増配",
            "direction": "up",
            "headline": "前期経常5割増着地に続き今期も16%増で6期連続最高益、前期配当を増額し今期も増配。",
            "detail": "8/14大引け後(15:30)発表。26年6月期の連結経常利益は前の期比52.8%増の451億円、27年6月期も前期比16.4%増の526億円で6期連続過去最高益・7期連続増収増益の見通し。4〜6月期(4Q)単独の経常利益は前年同期比2.0倍の79.7億円、売上営業利益率は15.5%→21.1%へ大幅上昇と足元の勢いが強い。配当は前期を46.1円→48.24円に増額、今期も49.91円へ増配。時価総額約1兆279億円。夜間PTSは4,170円(終値3,874円比+7.64%)。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140154"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=7747"
              }
            ]
          },
          {
            "code": "6951",
            "name": "日本電子",
            "tag": "赤字転落",
            "direction": "down",
            "headline": "1Q経常が13.6億円の赤字に転落(前年同期は57.8億円の黒字)、PTSは12%安。",
            "detail": "8/14大引け後(15:30)発表。27年3月期1Q(4〜6月)の連結経常損益は13.6億円の赤字で、前年同期の57.8億円の黒字から急転した。売上営業損益率は前年同期14.4%→-8.0%へ急悪化。時価総額4,559億円の東証プライム・電子顕微鏡大手だけにインパクトは大きい。夜間PTSは7,800円前後(終値8,847円比-11.8%)と、今回調べた中で最大級の下げ。月曜寄り付きでの窓開け下落に警戒。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140160"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6951"
              }
            ]
          },
          {
            "code": "6361",
            "name": "荏原製作所",
            "tag": "進捗率未達",
            "direction": "down",
            "headline": "上期最終は7%増益だが通期進捗率33.7%と5年平均を下回り、日経平均構成でPTS下落率トップ。",
            "detail": "8/14大引け後(15:30)にIFRS決算を発表。26年12月期上期(1〜6月)の連結最終利益は前年同期比7.1%増の335億円と増益ながら、通期計画995億円に対する進捗率は33.7%にとどまり5年平均の38.0%を下回った。直近3カ月の4〜6月期(2Q)は最終利益が前年同期比1.9%減の152億円と減益に転じ、売上営業利益率も11.6%→9.8%へ低下。下期は前年同期比45.6%増の659億円が必要な計算でハードルが高い。夜間PTSは5,350.1円(終値5,860円比-8.70%)で日経平均構成銘柄の値下がり率1位。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140078"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608141287"
              }
            ]
          },
          {
            "code": "6627",
            "name": "テラプローブ",
            "tag": "最高益予想",
            "direction": "watch",
            "headline": "非開示だった通期経常を161億円(前期比84%増)と開示、2期連続最高益へ。ただしPTSは小幅安。",
            "detail": "8/14大引け後(15:30)発表。26年12月期上期(1〜6月)の連結経常利益は前年同期比2.1倍の71.8億円。非開示だった通期予想を経常161億円(前期比84.0%増)と示し、2期連続の過去最高益更新見通しとなった。2Q単独でも経常は前年同期比2.2倍の39.2億円、売上営業利益率は20.1%→27.4%へ大幅上昇。ただし株価は決算前から思惑買いで8/14終値12,840円(+7.00%)と既に大きく上昇済みで、夜間PTSは12,439円(-3.1%)と逆に売られている。材料は強いが高値掴みリスクがある点に注意。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140264"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6627"
              }
            ]
          },
          {
            "code": "4251",
            "name": "恵和",
            "tag": "下方修正",
            "direction": "down",
            "headline": "通期経常を44億円→29.6億円へ32.7%下方修正、一転30%減益に。",
            "detail": "8/14大引け後(15:30)発表。26年12月期上期(1〜6月)の連結経常利益は前年同期比3.1%増の20.2億円と増益だったが、通期経常を従来44億円→29.6億円(前期42.4億円)へ32.7%下方修正し、一転して30.0%減益見通しとなった。逆算した下期の経常利益は前年同期比58.5%減の9.4億円。2Q単独でも経常は前年同期比16.1%減の7.6億円、売上営業利益率は20.0%→13.4%へ低下。夜間PTSは1,200.5円(終値1,309円比-8.3%)。ただし当日売買代金は1.6億円と薄い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140111"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=4251"
              }
            ]
          },
          {
            "code": "3844",
            "name": "コムチュア",
            "tag": "下方修正",
            "direction": "down",
            "headline": "1Q最終が5.1億円の赤字転落、通期最終も32.3億円→22.5億円へ30%下方修正。",
            "detail": "8/14大引け後(15:30)発表。27年3月期1Q(4〜6月)の連結最終損益は5.1億円の赤字(前年同期は5.7億円の黒字)に転落。あわせて通期最終利益を従来32.3億円→22.5億円(前期32.8億円)へ30.3%下方修正し、減益率が1.6%減→31.5%減へ拡大する見通しとなった。1Qの売上営業利益率も9.7%→7.8%へ悪化。時価総額475億円。夜間PTSは1,367円前後(終値1,472円比-約7%)。当日売買代金4.4億円と薄く、寄りの値付けには注意。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140199"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=3844"
              }
            ]
          },
          {
            "code": "6036",
            "name": "KeePer技研",
            "tag": "最高益予想",
            "direction": "up",
            "headline": "今期経常は30%増の90.1億円で2期ぶり最高益、17期連続増収へ。配当100円継続。",
            "detail": "8/14大引け後(15:35)発表。26年6月期の経常利益(非連結)は前の期比2.8%減の69.3億円と減益着地だったが、27年6月期は前期比30.0%増の90.1億円へ拡大し2期ぶりに過去最高益を更新する見通し。17期連続増収となる。足元の4〜6月期(4Q)経常は前年同期比48.8%増の26.3億円、売上営業利益率も29.5%→34.2%へ上昇と回復基調が鮮明。前期末配当60円(年間100円)、今期も年間100円を継続。夜間PTSは3,095円(終値2,958円比+4.6%)。当日売買代金5.1億円と薄い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140259"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6036"
              }
            ]
          },
          {
            "code": "6071",
            "name": "IBJ",
            "tag": "上方修正・増配",
            "direction": "up",
            "headline": "通期経常を15.3%上方修正し3期連続最高益予想を上乗せ、期末配当も13円→19円へ大幅増額。",
            "detail": "8/14大引け後(15:30)発表。26年12月期上期(1〜6月)の連結経常利益は前年同期比36.1%増の24.2億円で、従来予想18.2億円を大きく上回って着地した。通期経常を従来39.2億円→45.2億円(前期34.7億円)へ15.3%上方修正し、増益率は13.0%増→30.3%増に拡大、3期連続の過去最高益予想をさらに上乗せ。期末一括配当も13円→19円(前期10円)へ大幅増額。ただし2Q単独の売上営業利益率は16.0%→13.7%へ低下している点は留意。夜間PTSは895円(終値841円比+6.4%)。当日売買代金2.9億円と薄い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140219"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6071"
              }
            ]
          },
          {
            "code": "6728",
            "name": "アルバック",
            "tag": "V字回復予想も4Q失速",
            "direction": "watch",
            "headline": "今期は経常41%増でV字回復予想だが前期は30%減益・4Qも失速し、PTSは逆に5%安。",
            "detail": "8/14大引け後(15:30)発表。26年6月期の連結経常利益は前の期比30.4%減の199億円と落ち込み、27年6月期は前期比40.6%増の280億円へV字回復する見通しを示した。ただし直近3カ月の4〜6月期(4Q)経常は前年同期比17.0%減の53.7億円、売上営業利益率も9.1%→6.3%へ悪化しており足元の実勢は弱い。半導体製造装置の主力だけに市場は今期計画の達成確度を疑った形で、夜間PTSは8,850円(終値9,370円比-5.5%)と売られている。見出しの「41%増益」と株価の反応が逆方向である点に注意。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608140175"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6728"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "3659",
            "name": "ネクソン",
            "tag": "ストップ高（比例配分）",
            "direction": "up",
            "headline": "年間配当を60円→475円へ、9月末に415円の特別配当を発表しストップ高比例配分。",
            "detail": "終値3,022.0円(+500.5円、+19.85%)。始値・高値・安値すべて3,022円、約定回数はわずか1回で、取引時間内に商いが成立せず79万2,800株の買い注文を残して大引けで比例配分となった。出来高786,300株・売買代金23.8億円は配分ゆえの薄商いで、実質的な換金売りは8/17(月)の寄り付きに持ち越し。夜間PTSは3,640円(終値比+20.45%)とさらに上値を追っており、8/17は寄りが大きく遅れたうえでのギャップアップスタートが濃厚。時価総額約2兆4,000億円の日経225採用銘柄。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=3659"
              },
              {
                "label": "株探 材料ニュース",
                "url": "https://kabutan.jp/stock/news?code=3659&b=n202608140647"
              }
            ]
          },
          {
            "code": "4704",
            "name": "トレンドマイクロ",
            "tag": "ストップ安（比例配分）",
            "direction": "down",
            "headline": "業績下方修正で大幅減益見通しとなり、ストップ安比例配分。",
            "detail": "終値5,851円(-1,000円、-14.60%)。約定回数1回で取引時間内に商いが成立せず、3万3,500株の売り注文を残して大引けでストップ安比例配分となった。出来高310,700株・売買代金18.2億円は配分分のみで、売り切れていない玉が8/17(月)に持ち越される。夜間PTSは5,815円(17:48時点、終値比-0.6%)とさらに下値を試しており、8/17は売り気配で寄りが遅れる公算。時価総額8,244億円の大型株のため需給整理には時間がかかりやすい。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=4704"
              },
              {
                "label": "株探 本日のストップ高／ストップ安",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608141088"
              }
            ]
          },
          {
            "code": "4480",
            "name": "メドレー",
            "tag": "ストップ高（通常約定）",
            "direction": "up",
            "headline": "上半期が想定以上の大幅増益、初配当の実施も発表しストップ高。",
            "detail": "終値2,677円(+500円、+22.97%)。09:21に2,577円で寄り付いた後に買われ、安値2,551円から高値=終値2,677円のストップ高で引けた。比例配分ではなく通常約定(約定回数649回)で、出来高878,200株・売買代金23.3億円、VWAPは2,649.1円。夜間PTSは2,719.9円とストップ高水準を維持。寄り付いてから上値を伸ばした形で板は動いており、8/17は寄り付き後の値動きを取りやすい部類。情報・通信業は業種別で+2.16%と上位。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=4480"
              },
              {
                "label": "株探 本日のストップ高／ストップ安",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608141088"
              }
            ]
          },
          {
            "code": "6513",
            "name": "オリジン",
            "tag": "上昇率トップ",
            "direction": "up",
            "headline": "4〜6月期が営業黒字転換で通期計画を超過し、上昇率1位のストップ高。",
            "detail": "終値1,376円(+300円、+27.88%)で当日の値上がり率トップ。09:27に1,376円で寄り付き、一度1,345円まで押した後にストップ高を回復して引けた(約定回数589回)。出来高504,200株・売買代金6.9億円、VWAP1,374.58円と高値圏での商いが中心。夜間PTSは1,378円(終値比+0.1%)とほぼ横ばいで追撃買いは限定的。PBR0.30倍・時価総額92.2億円の低PBR小型株で、売買代金が10億円に満たないため翌朝の板の薄さと材料出尽くしの反落に警戒。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6513"
              },
              {
                "label": "株探 上昇率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_1"
              }
            ]
          },
          {
            "code": "3633",
            "name": "GMOペパボ",
            "tag": "ストップ高（比例配分）",
            "direction": "up",
            "headline": "今期配当予想の大幅増額修正を好感、商い不成立のまま比例配分でストップ高。",
            "detail": "終値2,200円(+400円、+22.22%)。今期最終利益を一転51%増益・最高益へ上方修正し、期末配当に特別配当74円を上乗せして167円とした。約定回数1回、出来高43,000株・売買代金0.9億円のみで、5万2,500株の買い注文を残して大引け比例配分。配当利回りは終値ベースで7.59%まで跳ね上がっている。夜間PTSは2,470円(終値比+12.3%)。時価総額120億円と小型で値幅が出やすい一方、板が薄く配分待ちのリスクが大きい。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=3633"
              },
              {
                "label": "株探 今朝の注目ニュース",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608140302"
              }
            ]
          },
          {
            "code": "4180",
            "name": "Appier Group",
            "tag": "ストップ高（比例配分）",
            "direction": "up",
            "headline": "会社計画超過の決算と通期業績予想の上方修正を好感し、ストップ高比例配分。",
            "detail": "終値1,132円(+150円、+15.27%)。約定回数1回・VWAP1,132円で一日を通じて商いが成立せず、17万1,600株の買い注文を残して大引けで比例配分となった。出来高572,400株・売買代金6.5億円と配分分のみ。夜間PTSは1,165円(終値比+2.9%)と小幅上乗せにとどまり、ネクソンほどの追撃買いは入っていない。なお同日はJSH〈150A〉と原田工業〈6904〉も比例配分で、いずれも8/17の寄り付きは大幅に遅れる見込み。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=4180"
              },
              {
                "label": "株探 本日のストップ高／ストップ安",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608141088"
              }
            ]
          },
          {
            "code": "3103",
            "name": "ユニチカ",
            "tag": "売買代金急増",
            "direction": "watch",
            "headline": "当日の会社開示は確認できず、需給主導で東証スタンダード断トツの売買代金に膨張。",
            "detail": "終値1,594円(+244円、+18.07%)。出来高45,765,900株・売買代金689.2億円(VWAP1,506.0円、約定回数62,438回)と、時価総額921億円の東証スタンダード銘柄としては異例の回転。09:06に1,440円で寄り付き、安値1,412円→15:12に高値1,610円と一日を通じて上値を追った。8月14日付の会社開示・材料ニュースは確認できず、8/6発表の1Q経常2.4倍(最終益3.1倍)を起点にした需給相場が続いている形。夜間PTSは1,643円(終値比+3.1%)。材料の裏付けが薄いぶん値動きは荒く、3営業日連続の急騰となっている点に注意。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=3103"
              },
              {
                "label": "株探 ユニチカ 開示情報",
                "url": "https://kabutan.jp/stock/news?code=3103&nmode=3"
              }
            ]
          },
          {
            "code": "7936",
            "name": "アシックス",
            "tag": "活況・上場来高値",
            "direction": "up",
            "headline": "今期経常を15%上方修正し最高益予想を上乗せ、配当も6円増額で3カ月ぶり上場来高値。",
            "detail": "終値5,281円(+515円、+10.81%)。13:00の上方修正・増配発表後に急伸し、14:14に高値5,389円をつけて上場来高値を更新した(安値は12:30の4,721円)。出来高26,323,200株・売買代金1,355.0億円、約定回数74,569回で全市場4位の活況。夜間PTSは5,222円(終値比-1.1%)とやや利食いに押されている。所属の「その他製品」は業種別騰落率トップ(+5.12%)で、任天堂〈7974〉・バンダイナムコ〈7832〉とセットのセクター物色が効いている。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=7936"
              },
              {
                "label": "株探 業種別騰落ランキング",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608141071"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "売買代金トップ",
            "direction": "up",
            "headline": "AI・半導体物色の中心で売買代金2兆4,500億円と全市場断トツ、約定回数も1位。",
            "detail": "終値53,740円(+1,940円、+3.75%)。出来高45,148,800株・売買代金2兆4,500.3億円、約定回数162,835回でいずれも全市場トップ。09:09に55,510円で寄り付き09:42に高値56,280円をつけたあと、10:20に安値53,020円まで急落する荒い値動きで、日中値幅は3,260円(約6%)。夜間PTSは54,599円(終値比+1.6%)と切り返している。値幅・板厚ともデイトレの主戦場だが、往復の振れが大きい点に注意。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=285A"
              },
              {
                "label": "株探 約定回数ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              }
            ]
          },
          {
            "code": "5074",
            "name": "テスホールディングス",
            "tag": "ストップ安（通常約定）",
            "direction": "down",
            "headline": "今期営業益12%減の計画を嫌気し、下落率上位のストップ安引け。",
            "detail": "終値649円(-150円、-18.77%)。09:00に786円で寄り付き高値797円をつけた後は終日売られ、安値=終値649円のストップ安で引けた。比例配分ではなく通常約定(約定回数3,495回)で、出来高2,429,200株・売買代金18.3億円、VWAPは753.4円。日中に買った参加者はほぼ全員が含み損を抱える形。夜間PTSは618円(終値比-4.8%)とストップ安を下抜けており、8/17も戻り売り優勢の展開を想定。同じくサイバー・バズ〈7069〉も一時ストップ安まで売られた。",
            "sources": [
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=5074"
              },
              {
                "label": "株探 下落率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "3659",
            "name": "ネクソン",
            "tag": "X話題",
            "direction": "up",
            "headline": "年間配当60円→475円の特別配当415円でストップ高、Xで「配当バグ」と拡散。",
            "detail": "8/13引け後の上期決算(最終利益が前年同期比2.0倍の868億円)と、期末配当30円→415円・年間475円への大幅増額修正を材料に8/14ストップ高。@quickdisclosure が開示を速報し、@fuwafuwa_trader が『配当バグ、利回り16%超』、@takatuka71 が『終値2,521.5円に対する利回り17.6%』と投稿するなど個人投資家の話題を独占した。@nagi_fx_ ら複数アカウントが週明けも継続物色を見込む一方、@losscutinvest は『週明けもどうせS高』と書き、PTSでの利益確定を指摘する声もあって方向感は分かれている。いずれもSNS上の個人の見解・思惑レベルで、権利確定が12月期末である点は各投稿では触れられていない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ネクソン 期末配当」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%8D%E3%82%AF%E3%82%BD%E3%83%B3%20%E6%9C%9F%E6%9C%AB%E9%85%8D%E5%BD%93"
              },
              {
                "label": "株探 本日注目すべき【好決算】銘柄",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608140266"
              }
            ]
          },
          {
            "code": "3660",
            "name": "アイスタイル",
            "tag": "X話題",
            "direction": "up",
            "headline": "増益・増配・発行済株式7.5%の自社株買いの三点セットでストップ高。",
            "detail": "26年6月期の営業利益40.9億円(前期比29.1%増)が会社計画を上振れ、27年6月期は50億円(同22.4%増)見通し。あわせて上限750万株・28億円(発行済の7.5%)の自社株買いを発表し、8/14ストップ高となった(終値517円、+18.31%)。@UsakoOlive は『増益増配大型自社株買いの三点セット＝非常に強い』、@kabu_lunch_kabu は『好決算＆希薄化回避』と評価し、@takataka777012 や @tokyosoken もS高・値上がり率上位として取り上げている。ただしいずれも個人アカウントの評価であり、買い需給の思惑が先行している点に留意。約定回数50回と大半が比例配分で、翌朝の寄り遅れに注意。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「アイスタイル 3660」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%203660"
              },
              {
                "label": "財経新聞 アイスタイル 大幅反発",
                "url": "https://www.zaikei.co.jp/article/20260814/865809.html"
              }
            ]
          },
          {
            "code": "3633",
            "name": "GMOペパボ",
            "tag": "X話題",
            "direction": "up",
            "headline": "上方修正で一転51%増益・最高益、配当74円増額でS高（+22%）。",
            "detail": "今期最終利益を一転51%増益・最高益へ上方修正し、期末配当に特別配当74円を上乗せして167円とした。8/14は+22.22%のストップ高。@SIROKURO2320 が『同じ日にネクソンも特別配当415円』と両銘柄を並べて言及、@happysky0301 も『+22% S高』と投稿している。SNS上では生成AI関連としての物色も指摘されるが、テーマ性は個人投資家の連想・思惑の域を出ない。当日売買代金0.9億円と極めて薄く比例配分での引けである点は、SNSの盛り上がりからは読み取れないので注意。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「S高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              },
              {
                "label": "株探 今朝の注目ニュース",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608140302"
              }
            ]
          },
          {
            "code": "6513",
            "name": "オリジン",
            "tag": "X話題",
            "direction": "up",
            "headline": "4〜6月期の営業黒字転換・通期計画超過で+27%のストップ高、低PBRも囃される。",
            "detail": "4〜6月期が営業黒字転換し通期計画を超過、原価率低下で営業益が大幅増となったことを材料に8/14は+300円(+27.88%)のストップ高。@takataka777012 が業績内容を、@fRiQZFgmPqFxeCo が『PBR0.30倍と極めて割安な水準も手伝いストップ高まで急騰』と投稿している。割安評価はあくまで個人アカウントの見立てで、上方修正の織り込み度合いについては裏取りできていない。当日売買代金6.9億円と流動性は限定的。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「オリジン 6513」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%AA%E3%83%AA%E3%82%B8%E3%83%B3%206513"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6513"
              }
            ]
          },
          {
            "code": "150A",
            "name": "JSH",
            "tag": "X話題",
            "direction": "up",
            "headline": "上限100万株の自社株買いと配当予想の増額修正でストップ高（+19%）。",
            "detail": "自社株買い(上限100万株)と配当予想の増額修正を材料に8/14はカイ気配スタートからストップ高(終値619円、+19.27%)。@takatuka71 が『JSH 自社株買い 17.6%』と発行済比率の大きさを指摘、@yasusada0314 や @ZxWRE6mBeVNNiVi のS高一覧にも掲載されている。時価総額が小さく需給で振れやすい銘柄というのがXでの共通認識で、あくまで個人の思惑・需給観測レベル。当日売買代金は0.1億円と極端に薄く、約定回数1回の比例配分。翌朝も寄り付きが大きく遅れる見込み。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「S高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=150A"
              }
            ]
          },
          {
            "code": "3895",
            "name": "ハビックス",
            "tag": "X話題",
            "direction": "down",
            "headline": "著名インフルエンサーの投資公表で2日連続S高、PTSでは失速し過熱警戒の声。",
            "detail": "業績材料ではなく、ひろゆき氏がX上で同社への投資を公表したことを引き続き材料視し、8/14まで2営業日連続ストップ高(+16.36%)。@wolfmuratafan は『インフルエンサーの煽りと個人投資家流入、2連続S高によるモメンタムが主因』と分析し、@angelarnel は法的問題の有無に言及、@BIGBANGspace86 は『S高するもPTSで失速』と投稿している。企業側の材料が確認できない需給・思惑のみの急騰で、Xでも過熱警戒の見方が目立つ。@prs24mato のように『予想価格4桁』と煽る投稿もあるが根拠は示されておらず、鵜呑みにできない。当日売買代金3.3億円と薄い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ハビックス 3895」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%8F%E3%83%93%E3%83%83%E3%82%AF%E3%82%B9%203895"
              },
              {
                "label": "Yahoo!リアルタイム検索「S高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "米サンディスクの高成長見通しへの連想で続伸、デイトレの本命として言及が集中。",
            "detail": "売買代金上位に居座り、Xでは『デイトレ銘柄はキオクシアオンリー』(@kohei19700915)、『デイトレ銘柄として優秀』(@tannkouhu67)と個人トレーダーの言及が最も多い一方、@todoroki_HMR や @jin77729407105 は『難易度が高い』と振れ幅の大きさを指摘している。@nagi_fx_ は8/17〜21週の見通しでアドバンテスト・ソフトバンクGと並べて挙げつつ、日経平均70,000円を利益確定売り警戒ラインとしている。@rot_rot300 は『来週も調整で下げてから上げるのか(トリプルボトム形成)』とチャート観測を投稿しているが、いずれも個人の相場観・思惑レベル。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「キオクシア 来週」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%AD%E3%82%AA%E3%82%AF%E3%82%B7%E3%82%A2%20%E6%9D%A5%E9%80%B1"
              },
              {
                "label": "Yahoo!リアルタイム検索「デイトレ 銘柄 来週」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%87%E3%82%A4%E3%83%88%E3%83%AC%20%E9%8A%98%E6%9F%84%20%E6%9D%A5%E9%80%B1"
              }
            ]
          },
          {
            "code": "6862",
            "name": "ミナトホールディングス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "上方修正・増配で8/14の値幅制限が4倍に拡大（基準3,450円→S高6,250円）。",
            "detail": "上方修正と増配を材料に連日急騰し、8/14は値幅制限が4倍に拡大(基準値3,450円、ストップ高6,250円)と @shinji_0511 が投稿。@akinamori9988 も材料を上方修正・増配と整理しており、@kabuevangelist や @Stand_dr39、@trader27348036 といった複数の個人アカウントが8/10以降くり返し注目銘柄として挙げている。実際の終値は3,800円(+10.14%)で、拡大した値幅の上限には遠く届いていない。値幅制限拡大は極端な過熱の裏返しでもあり、SNS上の言及は思惑・短期需給狙いが中心である点に留意が必要。当日売買代金137.8億円と流動性自体は厚い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「明日の注目銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              },
              {
                "label": "株探 個別ページ",
                "url": "https://kabutan.jp/stock/?code=6862"
              }
            ]
          }
        ]
      }
    ],
    "results": {
      "note": "8/17(月)対象プランの答え合わせ。30分の物差しで1勝3敗1分、引けで2勝2敗1分。最大の誤算は上位2つの買いプランで、シチズン時計は+4.07%のGUで寄った直後から売られて9:30時点-4.65%、朝日インテックも+5.42%GU後に9:30で-0.64%と、好決算でGUした銘柄を寄りから買う形が2銘柄とも機能しなかった(大引けまでには戻し、シチズンは-2.17%、朝日インテックは+0.47%)。売り目線は分かれ、日本電子は寄り→引けで-3.47%と想定通り戻りが鈍かった一方、荏原製作所は+3.92%と切り返して外れた。前日夕方時点で「荏原のPTSは安値5,350円から100円戻して終えており売り目線の根拠はやや弱まった」と書いていた点は結果と整合しており、夜間PTSの引け際の方向は翌日判断の材料として使える。見送りにしたネクソンは寄り→引けで-9.08%と大きく下げ、寄り遅れリスクを理由に降りた判断は結果的に機能した。学びは「好材料でGUした銘柄は寄りから追わず、寄り値を維持できるかを確認してから」の一点。",
      "items": [
        {
          "rank": 1,
          "code": "7762",
          "name": "シチズン時計",
          "side": "buy",
          "open": "2,863",
          "p30": "2,730",
          "close": "2,801",
          "gap": "+4.07%",
          "oc30": -4.65,
          "verdict30": "lose",
          "oc": -2.17,
          "verdict": "lose",
          "note": "通期16%上方修正の好材料で+4.07%のGU寄りとなったが、寄り直後の2,920円が当日高値で、9:20までに安値2,680円(寄り値比-6.4%)まで叩かれた。想定した「寄り値を維持できるか」は満たさず、後場に2,801円まで戻したものの寄り値には届かなかった。"
        },
        {
          "rank": 2,
          "code": "6951",
          "name": "日本電子",
          "side": "sell",
          "open": "7,692",
          "p30": "7,692",
          "close": "7,425",
          "gap": "-13.06%",
          "oc30": 0,
          "verdict30": "flat",
          "oc": -3.47,
          "verdict": "win",
          "note": "-13.06%のGD後、9:20〜9:25で7,727円までリバウンドして9:30時点は寄り値と同値。この前場の戻りを売れれば取れる形で、大引けは7,425円まで下値を切り下げシナリオ通りの結果になった。"
        },
        {
          "rank": 3,
          "code": "7747",
          "name": "朝日インテック",
          "side": "buy",
          "open": "4,084",
          "p30": "4,058",
          "close": "4,103",
          "gap": "+5.42%",
          "oc30": -0.64,
          "verdict30": "lose",
          "oc": 0.47,
          "verdict": "flat",
          "note": "6期連続最高益＋中計上方修正で+5.42%のGU寄り。寄り直後に3,922円(寄り値比-4.0%)まで押されて9:30時点は-0.64%、その後切り返して大引け4,103円と寄り値をわずかに上回った。押し目を待てば取れたが、寄り値維持の確認では入れない形。"
        },
        {
          "rank": 4,
          "code": "6361",
          "name": "荏原製作所",
          "side": "sell",
          "open": "5,275",
          "p30": "5,325",
          "close": "5,482",
          "gap": "-9.98%",
          "oc30": 0.95,
          "verdict30": "lose",
          "oc": 3.92,
          "verdict": "lose",
          "note": "-9.98%のGD寄りが当日安値圏で、9:15の5,222円を底に一貫して切り上げ大引け5,482円(寄り値比+3.92%)。前日夕方に指摘した「PTSが安値5,350円から100円戻して終えており売り目線の根拠はやや弱まった」が的中し、戻り売りは成立しなかった。"
        },
        {
          "rank": 5,
          "code": "3659",
          "name": "ネクソン",
          "side": "avoid",
          "open": "3,349",
          "p30": "3,159",
          "close": "3,045",
          "gap": "+10.82%",
          "oc30": -5.67,
          "verdict30": "win",
          "oc": -9.08,
          "verdict": "win",
          "note": "+10.82%のGUで寄ったがその寄り値3,349円が当日高値で、9:30時点-5.67%、大引け3,045円(寄り値比-9.08%)と一貫して売られた。前日PTSが高値3,722円から3,580円へ失速した寄り天型がそのまま東証で再現され、見送り判断が機能した。"
        }
      ]
    }
  },
  {
    "date": "2026-08-13",
    "targetDate": "2026-08-14",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8/13(木)の東京市場は日経平均が前日比784円53銭高(+1.16%)の6万8,308円59銭と3日続伸し、終値ベースで7月15日以来約1カ月ぶりに6万8,000円台を回復した。前日発表の米7月CPIが前年同月比3.4%上昇と6月の3.5%から鈍化して米早期利上げ観測が後退し、SOX指数が+2.49%と大幅高になった流れを受けて、寄り付き直後に一時1,200円超高の6万8,799円71銭まで上値を伸ばした。ただ買い一巡後は利益確定売りに押され、後場は「政府が日銀の早期利上げを支持」との米ブルームバーグ報道で円が一時159円10銭台まで急伸し長期金利も上昇、上げ幅を縮めて引けている。TOPIXは7日続伸の4,176.04(+37.04/+0.89%)で連日の史上最高値更新となった一方、グロース250は4日ぶり反落の743.10(-2.58)と新興株は逆行安。プライム売買代金は10兆206億円と膨らみ、値上がり1,010・値下がり498と全体の約65%が上昇した。業種別では日銀の早期利上げ観測から銀行業が上昇率トップで、みずほFGが高値引け、京都FG・いよぎんHDなど地銀が上場来高値を更新している。個別では村田製作所が+10.25%・売買代金3,267億円、太陽誘電が+6.53%とMLCC勢が急伸し、AI・半導体への資金回帰が鮮明だった。ストップ高12銘柄・ストップ安3銘柄。",
      "points": [
        {
          "label": "日経平均",
          "value": "68,308.59円 (+784.53 / +1.16%) 3日続伸",
          "note": "始値68,033.17円、高値68,799.71円、安値68,006.17円。約1カ月ぶりに6万8,000円台を回復したが、日足は一目均衡表の雲上限に押し返され上ヒゲを残した。プラス寄与はアドバンテスト(約335円)、東京エレクトロン、イビデン、村田製作所、TDKの上位5銘柄で計約656円。"
        },
        {
          "label": "TOPIX",
          "value": "4,176.04 (+37.04 / +0.89%) 7日続伸・史上最高値更新",
          "note": "連日の最高値更新。後場は日銀の早期利上げ観測から銀行株に物色が集中し、みずほFGが高値引け、京都FG・いよぎんHDなどの地銀が上場来高値を更新した。"
        },
        {
          "label": "グロース250",
          "value": "743.10 (-2.58 / 約-0.35%) 4日ぶり反落",
          "note": "東証グロース市場指数も953.02(-2.47)と反落し、値下がり275・値上がり262。7月29日の年初来安値から前日までの9営業日で10.8%上昇しており、利益確定売りが出やすい位置だった。"
        },
        {
          "label": "売買代金・騰落",
          "value": "プライム売買代金 10兆206億円 / 売買高24億350万株、値上がり1,010・値下がり498・変わらず48",
          "note": "東証33業種は21業種上昇・12業種下落。上昇上位は(1)銀行業(2)ガラス・土石(3)電気機器(4)金属製品(5)機械、下落上位は(1)ゴム製品(2)鉄鋼(3)その他製品(4)輸送用機器(5)鉱業。ストップ高12銘柄、ストップ安3銘柄。"
        },
        {
          "label": "NYダウ(前日)",
          "value": "53,839.99ドル (+69.72 / +0.13%) 4日ぶり反発 ★8/13確定値",
          "note": "8月13日終値。米7月PPIの下振れと原油安を好感して反発したが、雇用関連指標の弱さで一時マイナス転換する場面もあり伸びは限定的だった。S&P500は7,798.99(+50.49/+0.65%)で8月7日以来の高値水準。米10年債利回りは4.641%(-0.052)と全年限で低下。"
        },
        {
          "label": "ナスダック(前日)",
          "value": "26,803.03 (+214.54 / +0.81%) 続伸 ★8/13確定値",
          "note": "長期金利低下を追い風にAI・ハイテク株が終日堅調。SOX指数は12,455.99(+56.62/+0.45%)で、前日の+2.49%の反動もあり伸びは小幅にとどまった。NVDA 225.30ドル(+0.54%)、AMD 483.01ドル(+0.02%)と主力AI半導体は小動き。半面シスコはAI需要ピーク観測で下落、アプライド・マテリアルズは引け後決算がサプライズ乏しく時間外で下落しており、東京の半導体製造装置株には重し。VIXは14.62(+0.07)と低位安定。"
        },
        {
          "label": "CME日経先物",
          "value": "69,165円 (大証日中終値68,260円比 +905円 / +1.31%) ★朝7時時点",
          "note": "日本時間8/14 5:23時点。4:27時点では69,285円(+1,025円)まで上昇していた。日経平均の現物終値68,308.59円に対しては約+856円のギャップで、大幅高スタートが見込まれる水準。大阪取引所の日経225先物(9月限)ナイトセッション終値も69,140円(前日清算値比+880円、出来高7,741枚)、日経225miniは69,145円。TOPIX先物は4,209ポイント(+28.5)。ただし本日はSQ算出日で寄り付きの需給が振れやすく、先物の水準がそのまま寄り値になるとは限らない。"
        },
        {
          "label": "米7月PPI",
          "value": "前月比 0.0%(予想+0.2%) / 前年同月比 +4.7%(予想+4.9%、6月+5.5%) ★下振れ",
          "note": "前日の7月CPI(前年比+3.4%)に続きインフレ鈍化を確認し、FRBの9月利上げ観測が後退した(このサイクルのFRBは利上げ局面)。ただしコア前年比は+4.2%と予想+4.1%をわずかに上回っている。発表後は株高・米金利低下・ドル売りとなったが、その後の米30年債入札が低調(最高落札利回りは2001年来の高さ)で金利が下げ止まりドルは買い戻された。フィッチは米国格付けを「AA+」・見通し「安定的」で据え置き、格下げは回避されている。"
        },
        {
          "label": "ドル円",
          "value": "1ドル=159円48〜49銭 (8/14 7:07時点、13日夕方比 約10銭の円安)",
          "note": "NY市場ではPPI下振れ後に159円02銭まで円高が進んだあと、低調な米30年債入札を受けたドル買い戻しで159円57銭まで戻す往って来い。方向感は乏しくほぼ横ばい圏で朝を迎えている。ユーロ円は183円89〜91銭、ポンド円215円08銭、豪ドル円112円59銭。日銀の早期利上げ観測と160円接近時の為替介入警戒が引き続き上下双方向の変動要因。"
        },
        {
          "label": "日本10年債利回り",
          "value": "2.865% (+0.015 / 13日16:48時点)",
          "note": "日銀の早期利上げ観測を背景に水準を切り上げた。金利上昇がバリュー株買い・グロース株売りを促し、後場の値がさ半導体株の利益確定売りの口実になったとの指摘がある。株探記事では2.870%と報じられており出所差がある。"
        },
        {
          "label": "WTI原油",
          "value": "1バレル=81.25ドル (-2.02 / -2.43%) ★8/13終値",
          "note": "取引時間中は80.60ドルまで下落。OPECが8/12月報で2026年の世界石油需要見通しを引き下げたことと、EIA週間統計で米原油在庫が予想に反して大幅増加したことが主因で、地政学要因による下げではない。ホルムズ海峡は6月に米イランが戦闘終結の覚書で合意済みだが完全正常化は未確認のまま。原油安は石油・資源株にマイナス、電力・空運・小売などコスト減メリット業種にプラスに働きやすい。NY金12月限は4,404.60ドル(-62.90/-1.41%)と反落。"
        }
      ],
      "outlook": "【朝7:00更新】注目された米7月PPIは前月比0.0%(予想+0.2%)・前年比+4.7%(予想+4.9%)と下振れし、前日のCPIに続いてインフレ鈍化が確認された。米金利低下を受けてナスダックが+0.81%、SOXも+0.45%と続伸し、CME日経平均先物は69,165円と大証日中終値比+905円、日経225先物のナイトセッションも69,140円(+880円)で引けている。現物終値68,308.59円に対して800〜900円規模のギャップアップで始まる公算が大きく、寄り付きで節目の6万9,000円台、7万円までは約700円という位置まで一気に近づく。ただし本日は8月限オプションSQ(マイナーSQ)の算出日で、寄り付きのSQ値決定に絡む売買により指数・大型株の朝方の値動きが荒くなりやすい。過去10年のSQ日の日経平均は6勝4敗と方向性は定まっていない。大幅GUで寄ること自体が高値掴みのリスクを高めるため、指数を追うより当日開示のあった個別材料株に絞るほうが分がある地合いと考えられる。企業決算は本日363社と決算集中期間(7/24〜8/14)の最終日で、場中にアシックス・アルバック・トリドール、引け後に荏原・ラクス・電通グループ・シチズン・日本電子・サンドラッグ・朝日インテックなどが控える。アサヒやSOMPOなど発表時間が未確認の銘柄もあり、場中に突然開示が出るリスクがある。ドル円は159円48〜49銭とほぼ横ばい、ADRは67銘柄中48銘柄上昇と小高い水準で、東エレクが+2.09%と円換算で最も買われている。一方でシスコのAI需要ピーク観測やアプライド・マテリアルズの時間外安は半導体製造装置株の重しになりうる。テマセクがSKハイニックス・サムスンへの直接投資を計画との報道でメモリ・半導体への資金流入期待も出ており、テーマとしては強弱が混在している。お盆期間で機関投資家の商いが細るうえ週末を控えるため、ポジションを翌週に持ち越さない前提で見るのが無難。日銀の10月までの利上げ観測に関する続報と、長期金利上昇→銀行・保険 vs 半導体の綱引きも引き続き変動要因となる。",
      "sources": [
        {
          "label": "株探 - 日経平均 大引け(8月13日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608131172"
        },
        {
          "label": "株探 - クロージング(8月13日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608131163"
        },
        {
          "label": "株探 - グロース市況(8月13日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608131176"
        },
        {
          "label": "株探 - 明日の株式相場に向けて(8月13日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608131206"
        },
        {
          "label": "株探 - 明日の為替相場見通し＝米7月PPIに注目",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608131207"
        },
        {
          "label": "株探 - 日銀為替市況 午後5時時点",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608131214"
        },
        {
          "label": "株探 - 本日のストップ高銘柄(8月13日)",
          "url": "https://kabutan.jp/warning/?mode=3_1"
        },
        {
          "label": "株探 - 08月14日の決算発表予定銘柄(364銘柄)",
          "url": "https://kabutan.jp/warning/?mode=5_1"
        },
        {
          "label": "株探米国株 - 米主要3指数・SOX指数",
          "url": "https://us.kabutan.jp/"
        },
        {
          "label": "日本経済新聞 - 日本国債10年(長期金利)",
          "url": "https://www.nikkei.com/marketdata/quote/JP10YT/"
        },
        {
          "label": "日本経済新聞 - WTI原油先物",
          "url": "https://www.nikkei.com/marketdata/quote/CLC1/"
        },
        {
          "label": "財経新聞 - 日経平均大引け(8月13日)",
          "url": "https://www.zaikei.co.jp/article/20260813/865621.html"
        },
        {
          "label": "日本取引所グループ - 最終清算数値(SQ)",
          "url": "https://www.jpx.co.jp/markets/derivatives/special-quotation/"
        },
        {
          "label": "【朝更新】株探 - NY株式 NYダウは69.72ドル高(8/13米国市場)",
          "url": "https://s.kabutan.jp/news/n202608140218/"
        },
        {
          "label": "【朝更新】株探 - 米国株概況 CME日経平均先物・ダウ・ナスダック",
          "url": "https://s.kabutan.jp/news/n202608140126/"
        },
        {
          "label": "【朝更新】株探 - 7月の米PPI、前月比変わらず 予想下回る",
          "url": "https://s.kabutan.jp/news/n202608131439/"
        },
        {
          "label": "【朝更新】株探 - 日経225先物 14日夜間取引終値=880円高、6万9140円",
          "url": "https://s.kabutan.jp/news/n202608140196/"
        },
        {
          "label": "【朝更新】株探 - NY為替 米7月PPIが鈍化(ドル円・ユーロ円)",
          "url": "https://s.kabutan.jp/news/n202608140245/"
        },
        {
          "label": "【朝更新】株探 - 原油は2.43%安=NY原油終値(WTI 81.25ドル)",
          "url": "https://s.kabutan.jp/news/n202608140029/"
        },
        {
          "label": "【朝更新】株探 - 本日の経済スケジュール ★オプションSQに注目",
          "url": "https://s.kabutan.jp/news/n202608140228/"
        },
        {
          "label": "【朝更新】株探 - 本日の決算発表予定 荏原、アシックスなど363社(8/14)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608140187"
        },
        {
          "label": "【朝更新】株探 - 夜間PTS 上昇率ランキング",
          "url": "https://kabutan.jp/warning/pts_night_price_increase"
        },
        {
          "label": "【朝更新】株探 - 夜間PTS 下落率ランキング",
          "url": "https://kabutan.jp/warning/pts_night_price_decrease"
        },
        {
          "label": "【朝更新】トレーダーズ・ウェブ - ADR銘柄引け値一覧(8/13、1ドル159.53円換算)",
          "url": "https://www.traders.co.jp/market_fo/adr"
        },
        {
          "label": "【朝更新】株探 - フィッチ、米国の格付けを「AA+」で据え置き",
          "url": "https://s.kabutan.jp/news/n202608140177/"
        }
      ]
    },
    "themes": [
      "AI・半導体（メモリー）",
      "MLCC・電子部品（AIサーバー向け）",
      "銀行・金利上昇",
      "決算プレイ（4-6月期好決算・上方修正）",
      "円安メリット",
      "生成AI・DXサービス"
    ],
    "prices": {
      "3103": {
        "close": "1,350",
        "change": "+22.50%",
        "turnover": "393.4億円"
      },
      "3465": {
        "close": "3,825",
        "change": "+4.08%",
        "turnover": "9.8億円"
      },
      "3633": {
        "close": "1,800",
        "change": "+0.28%",
        "turnover": "0.2億円"
      },
      "3659": {
        "close": "2,521.5",
        "change": "-0.20%",
        "turnover": "69.8億円"
      },
      "3660": {
        "close": "437",
        "change": "-1.80%",
        "turnover": "5.1億円"
      },
      "3692": {
        "close": "5,260",
        "change": "-2.59%",
        "turnover": "8.8億円"
      },
      "3895": {
        "close": "489",
        "change": "+19.56%",
        "turnover": "4.5億円"
      },
      "4052": {
        "close": "583",
        "change": "-20.46%",
        "turnover": "3.6億円"
      },
      "4255": {
        "close": "3,200",
        "change": "+18.56%",
        "turnover": "0.3億円"
      },
      "4259": {
        "close": "692",
        "change": "-17.81%",
        "turnover": "53.0億円"
      },
      "4323": {
        "close": "1,959",
        "change": "+2.30%",
        "turnover": "2.1億円"
      },
      "4704": {
        "close": "6,851",
        "change": "-1.65%",
        "turnover": "68.2億円"
      },
      "5698": {
        "close": "873",
        "change": "-1.02%",
        "turnover": "3.4億円"
      },
      "6027": {
        "close": "3,150",
        "change": "+18.87%",
        "turnover": "28.9億円"
      },
      "6287": {
        "close": "2,920",
        "change": "+12.09%",
        "turnover": "17.1億円"
      },
      "6340": {
        "close": "5,110",
        "change": "+15.87%",
        "turnover": "36.7億円"
      },
      "6862": {
        "close": "3,450",
        "change": "+17.03%",
        "turnover": "0.8億円"
      },
      "6976": {
        "close": "10,935",
        "change": "+6.53%",
        "turnover": "3,507.9億円"
      },
      "6981": {
        "close": "8,311",
        "change": "+10.25%",
        "turnover": "3,266.9億円"
      },
      "7911": {
        "close": "5,448",
        "change": "+10.78%",
        "turnover": "374.7億円"
      },
      "141A": {
        "close": "3,330",
        "change": "-2.63%",
        "turnover": "35.6億円"
      },
      "480A": {
        "close": "1,040",
        "change": "-1.33%",
        "turnover": "0.4億円"
      },
      "194A": {
        "close": "1,900",
        "change": "+26.67%",
        "turnover": "3.9億円"
      },
      "146A": {
        "close": "4,005",
        "change": "+21.18%",
        "turnover": "5.0億円"
      },
      "285A": {
        "close": "51,800",
        "change": "+3.87%",
        "turnover": "23,929.2億円"
      }
    },
    "plans": {
      "note": "【朝7:00更新】米7月PPIの下振れを受けてCME日経先物が69,165円(大証比+905円)、ナイトセッションも69,140円(+880円)まで買われており、日経平均は800〜900円規模の大幅GUで寄る公算が大きい。地合いは追い風だが、指数自体が大きく跳ねて寄る日は個別銘柄も寄り値が高く付きやすく、寄り天リスクが平常時より高い点に注意したい。加えて8/14は8月限マイナーSQの算出日で、寄り付きはSQ値決定に絡んだ売買で指数・大型株ともに値動きが荒くなりやすい。決算集中期間の最終日で363社の発表が控えており、指数を追うよりも当日の新規開示が出た個別材料株に絞るほうが分がある地合いと考えられる。8/13の答え合わせでは「当日の新規開示があった大幅ギャップ銘柄はギャップ方向に素直に伸び、材料が前日からの持ち越しだった銘柄は寄り天になった」という差が出たため、今回は13日引け後に新規開示のあった銘柄を上位に、材料の裏付けが取れない急騰株は見送り側に置いている。朝の夜間PTSでは全5銘柄の気配を確認済みで、下記各プランのシナリオに反映した。お盆で商いが細り週末も控えるため、ポジションを翌週に持ち越さない前提で見るのが無難。",
      "items": [
        {
          "rank": 1,
          "code": "3659",
          "name": "ネクソン",
          "side": "buy",
          "stance": "特別増配サプライズ・大幅GU後の値持ち確認",
          "confidence": "高",
          "confidenceScore": 75,
          "basis": "上期最終益が前年同期比2.0倍の868億円 × 年間配当を60円→475円へ415円の大幅増額修正＋自己株消却 × PTS3,021.5円(+19.8%)で日経平均構成銘柄の上昇率トップ × X決算速報系アカウント(@kessan_db・@irbank等)で拡散 — 決算・PTS・SNSの3系統が重なった",
          "scenario": "13日引け後の2Q決算で上期最終益が前年同期比2.0倍の868億円(売上高2,733億円/+17.4%、経常1,157億円/+71.4%)となり、同時に今期年間配当を60円→475円へ415円増額修正した。終値2,521.5円に対する増配額の大きさから需給インパクトが大きく、PTSは+19.8%まで買われている。日経225構成銘柄で当日売買代金も69.8億円あり寄りで値がつかない心配は小さいことから、大幅GUで寄ったあと寄り値を維持できるかを見極めるのが基本シナリオ。【朝7:00更新】夜間PTSは最終気配3,021.5円(21:02時点、+19.83%)で夕方の水準を維持したまま引けており、値崩れは起きていない。ただしPTS出来高は1,500株と薄く、値付けの精度は高くない。加えて本日は日経平均自体がCME先物ベースで+900円規模のGU観測で、指数採用銘柄は市場全体の押し上げ分も上乗せされて寄る。地合いは追い風だが、そのぶん寄り値が高く付いて寄り天になるリスクも上がっている点は差し引いて見たい。",
          "entry": "PTS水準(3,000円前後)を目安に寄り値を確認し、寄り後30分で寄り値を割り込まず高値を切り上げる形になった場合に限って追随を検討する形。寄り直後に高値をつけて失速する寄り天なら手を出さない。",
          "invalidation": "寄り値を明確に下回って推移した場合、または前場中に当日安値を更新した場合は無効。",
          "risk": "配当の権利確定は12月期末で権利取りは4カ月以上先であり、増配だけを理由にした買いは長続きしにくい。2Q単独では売上営業利益率が31.7%→25.8%に低下しQ3も減益見通しとされており、還元インパクトが一巡すると本業評価へ回帰する可能性がある。GU幅が大きいぶん寄り天リスクも相応に高い。"
        },
        {
          "rank": 2,
          "code": "4704",
          "name": "トレンドマイクロ",
          "side": "sell",
          "stance": "下方修正・GD後の戻り売り目線",
          "confidence": "中",
          "confidenceScore": 60,
          "basis": "通期経常を551億円→460億円へ16.5%下方修正し一転14.8%減益 × 2Q単独の売上営業利益率が20.3%→8.3%へ急低下 × PTS6,070円(-11.3%)で日経平均構成銘柄の下落率トップ × 当日売買代金68.2億円と流動性十分",
          "scenario": "上期経常は前年同期比15.6%増の248億円だったが、通期経常を551億円→460億円(前期539億円)へ16.5%下方修正し、一転して14.8%減益見通しとなった。逆算した下期経常は前年同期比34.9%減の211億円で、2Q単独の売上営業利益率も20.3%→8.3%と急低下している。前回8/13の答え合わせでもDMG森精機・Finatextの下方修正銘柄がGD後にさらに下値を切り下げており、当日開示の悪材料はGD一巡後も戻りが鈍い傾向。GDで寄ったあとの戻りが前日終値に届かないなら売り目線を継続するのが基本シナリオ。【朝7:00更新】夜間PTSは最終気配6,049.8円(23:52時点、-11.69%)。PTS出来高17,200株・売買代金1.04億円と、下落側のPTS銘柄では突出して商いが厚く、値付けの信頼度は高い。一方で本日は日経平均が+900円規模のGUで寄る観測となっており、指数全体が強い日に指数採用銘柄を売り目線で見ることになる点は逆風。市場全体の押し上げが個別の悪材料をある程度相殺し、寄り底から買い戻される展開もありうるため、夕方時点より条件は悪くなったと見て自信度を引き下げた。",
          "entry": "GD後の寄り値を確認し、寄り後30分で高値を切り下げて前日終値6,851円を回復できない形なら戻り売り目線を継続する形。",
          "invalidation": "寄り後に前日終値6,851円を回復して定着した場合は下方修正が織り込み済みと判断して無効。",
          "risk": "下方修正はGDの時点で相当程度織り込まれるため、寄り底から買い戻しが入って踏み上げられる可能性がある。日経225構成銘柄で自社株買いなどの追加開示が出た場合は急反発しうる。14日はSQ日で指数採用銘柄は寄り付きの値が需給で振られやすい点にも注意。"
        },
        {
          "rank": 3,
          "code": "6340",
          "name": "澁谷工業",
          "side": "buy",
          "stance": "商いを伴ったS高・上場来高値の翌日継続性",
          "confidence": "中",
          "confidenceScore": 50,
          "basis": "27年6月期に営業益160億円(+22.3%)計画 × 年間配当100円→120円へ増配 × 出来高75万3,700株・売買代金36.7億円を伴うストップ高で上場来高値更新（比例配分ではなく商いが成立して引けている）",
          "scenario": "13日14時ごろ発表の27年6月期予想が売上高1,500億円(+10.6%)・営業利益160億円(+22.3%)、年間配当も100円→120円への増配となり、後場に商いを伴ってストップ高まで買われて上場来高値を更新した。比例配分ではなく板が成立したまま引けているため翌朝も寄りは付きやすいと考えられる。S高翌日の初動が続くかを寄り後の値持ちで判断するのが基本シナリオ。【朝7:00更新】夜間PTSは最終気配5,020円(23:37時点、-1.76%)と、S高翌日にもかかわらず前日終値をやや下回って引けた。PTS出来高は600株と極めて薄く一概には判断できないが、少なくとも夜間に買いが継続する動きは確認できず、S高の勢いをそのまま持ち越す材料にはなっていない。指数が大幅GUで寄る日はこうした個別のS高翌日銘柄に資金が向かいにくい面もあり、夕方時点より条件はやや悪いと見て自信度を引き下げた。",
          "entry": "S高値5,110円近辺での寄り値を確認し、GUが小幅で寄り後に高値を切り上げる形なら順張りを検討する形。大幅GUで寄った場合は寄り天リスクが高いため見送る。",
          "invalidation": "寄り後に前日終値4,410円方向へ押し戻された場合、または寄り値を割り込んで戻せない場合は無効。",
          "risk": "上場来高値圏で戻り待ちの売りは薄い反面、15.87%動いた翌日は利益確定売りが出やすい。14日はSQ日で朝方の値動きが荒れやすく、S高翌日の初動は上下に振れやすい。当日の答え合わせでも日本マイクロニクスが同様の高値追いパターンで寄り天になっている。"
        },
        {
          "rank": 4,
          "code": "3103",
          "name": "ユニチカ",
          "side": "avoid",
          "stance": "材料の裏付けがない急騰・過熱警戒で見送り",
          "confidence": "中",
          "confidenceScore": 42,
          "basis": "終値+22.50%・出来高3,010万株・約定回数40,697回で全体13位という過熱 × 当日の適時開示・材料ニュースは株探で確認できず × 信用買い残が+287万株増との言及(X、裏付け未取得) × 「半導体基板材料(ガラスクロス)関連」「データセンター関連」という文脈はSNS上の思惑にとどまる",
          "scenario": "始値1,104円から終値1,350円(+22.50%)まで買われ、売買代金393.4億円と流動性そのものは十分だが、当日の会社側開示は確認できていない。直近の確認できる材料は8月6日発表の1Q(経常2.4倍)で、当日の直接材料は不明のまま需給だけで動いた形。材料の裏付けが取れないまま急騰した銘柄は翌日の値動きが信用需給に左右されやすく、寄り付きから取りにいく場面ではないというのが基本シナリオ。【朝7:00更新】夜間PTSは最終気配1,374円(00:17時点、+1.78%)。PTS出来高12万5,500株と個別株では厚めの商いを伴い、レンジは1,333〜1,378円で高値圏を維持したまま引けている。会社側の新規開示は朝時点でも確認できておらず、材料不明のまま買いが続いている状況は変わらない。ただし夜間も崩れず地合いも追い風のため、見送りが「取りこぼし」になる可能性は夕方時点より高まっており、その分だけ自信度を引き下げた。",
          "entry": "翌朝の寄り付きでの新規参加は見送り。会社側から材料が改めて開示され、寄り後に出来高を伴って高値を切り上げるのを確認できた場合に限って検討する形。",
          "invalidation": "会社側から具体的な材料開示が出て値動きの根拠が確認できた場合は見送り判断を再考する。",
          "risk": "見送った場合、テーマ物色が続いて一段高となる取りこぼしのリスクがある。逆に飛び付いた場合は積み上がった信用買い残の整理で急落するリスクがあり、+22.5%の翌日は値幅も荒くなりやすい。"
        },
        {
          "rank": 5,
          "code": "3895",
          "name": "ハビックス",
          "side": "avoid",
          "stance": "インフルエンサー起因の急騰・薄商いで見送り",
          "confidence": "低",
          "confidenceScore": 20,
          "basis": "ひろゆき氏(@hirox246)の投資表明ポストを起点にXで拡散しストップ高 × 当日売買代金4.5億円と薄く、プラン化の流動性基準(10億円)を満たさない × 株価急騰を裏付ける新規の業績開示は確認できず",
          "scenario": "ひろゆき氏がXでハビックスへの投資開始を表明したことをきっかけに買いが集まり、終値489円(+19.56%)まで買われた。ただし当日売買代金は4.5億円と薄く、8月7日開示の今期予想(売上高134億円/+10.7%、営業利益5億円程度)以上の新規材料は確認できていない。影響力のある個人の発信による需給主導の値動きで、翌日も同じ買いが続く保証はないというのが基本シナリオ。【朝7:00更新】夜間PTSは最終気配569円(23:27時点、+16.36%)まで買い上げられ、PTS出来高も33万3,200株と時価総額の小さい銘柄としては相当な商いを伴った。夜間の段階でさらに買いが集まっており、寄り付きは大幅高で始まる可能性が高い。会社側からの新規開示は朝時点でも確認できておらず、需給主導という構図は変わらないため見送りの判断自体は維持するが、上昇が続いた場合の取りこぼしは大きくなる。",
          "entry": "翌朝の寄り付きでの新規参加は見送り。板が薄く成行が滑りやすいため、参加するとしても数量を絞ったうえで寄り付き後の板の厚みを確認してからとなる。",
          "invalidation": "会社側から業績・提携等の具体的な開示が出て、売買代金が10億円を超える水準で商いが定着した場合は見送り判断を再考する。",
          "risk": "インフルエンサー起因の急騰は翌日以降の反動が大きくなりやすく、時価総額の小さい銘柄では板が薄いぶん下落も急になる。@kotoiy081124701らが指摘するとおり低流動性株の追い買いは約定価格が滑りやすい。SNSの言及はいずれも裏付けが取れておらず思惑の域を出ない。"
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "3659",
            "name": "ネクソン",
            "tag": "好決算",
            "direction": "up",
            "headline": "上期最終益が2.0倍の868億円、今期年間配当を60円→475円へ415円の大幅増額修正。",
            "detail": "26年12月期上期(1-6月)の連結最終利益(IFRS)は前年同期比2.0倍の868億円、売上高は同17.4%増の2,733億円、経常利益は同71.4%増の1,157億円。同時に今期年間配当を従来計画60円→475円(前期45円)に増額修正し、自己株式の消却も発表した。13日終値は2,521.5円(-0.20%)だったが、PTSナイトセッション17時30分時点では3,021.5円(+19.8%)と日経平均構成銘柄の上昇率トップ。ただし4-6月期(2Q)は最終益+76.9%の一方で売上営業利益率が31.7%→25.8%に低下している。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130169"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131209"
              }
            ]
          },
          {
            "code": "4704",
            "name": "トレンドマイクロ",
            "tag": "下方修正",
            "direction": "down",
            "headline": "通期経常益を551億円→460億円へ16.5%下方修正、一転14.8%減益見通しに。",
            "detail": "26年12月期上期(1-6月)の連結経常利益は前年同期比15.6%増の248億円だったが、通期経常益を従来予想551億円→460億円(前期539億円)へ16.5%下方修正し、一転して14.8%減益見通しとなった。上期実績と通期計画からの試算では下期経常益は前年同期比34.9%減の211億円。4-6月期(2Q)単独の経常益は前年同期比20.9%減の71.7億円、売上営業利益率も20.3%→8.3%へ急低下した。日経平均構成銘柄で、13日終値6,851円に対しPTSは6,070円(-11.3%)と構成銘柄の下落率トップ。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130101"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131209"
              }
            ]
          },
          {
            "code": "3633",
            "name": "GMOペパボ",
            "tag": "上方修正",
            "direction": "up",
            "headline": "今期最終益を7.3億円→13.2億円へ79.9%上方修正、一転50.6%増益・最高益で期末配当も93円→167円。",
            "detail": "26年12月期上期(1-6月)の連結最終利益は前年同期比2.7倍の10.7億円。法人税等調整額(益)の計上を主因に通期最終益を従来予想7.3億円→13.2億円(前期8.7億円)へ79.9%上方修正し、2期連続の過去最高益見通しとなった。期末一括配当も従来93円→167円(前期111円)へ大幅増額。ただし上期売上高は前年同期比5.0%減・営業益14.1%減と本業は減速しており、逆算した下期最終益は前年同期比48.0%減の2.5億円。Xでは@nabu_aiaが「子会社解散に伴う繰延税金資産の計上であって本業の急成長ではない」と利益の質を疑問視している。当日売買代金0.2億円と極端に薄い。終値1,800円に対しPTSは2,200円(+22.2%)。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130165"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131209"
              }
            ]
          },
          {
            "code": "3465",
            "name": "ケイアイスター不動産",
            "tag": "上方修正",
            "direction": "up",
            "headline": "1Q経常益93.2%増、通期経常を285億円→315億円へ10.5%上方修正し年間配当も150円に増額。",
            "detail": "27年3月期1Q(4-6月)の連結経常利益は前年同期比93.2%増の76.0億円、売上高1,027億円。通期経常益を従来285億円→315億円(前期249億円)へ10.5%上方修正し、増益率見通しは14.2%増→26.2%増に拡大、2期連続の過去最高益予想をさらに上乗せした。上期・下期配当をそれぞれ70円→75円へ増額し年間150円。1Qの売上営業利益率は5.3%→8.1%に改善。13日終値は3,825円(+4.08%)、PTSは4,028.5円(+5.3%)。当日売買代金は9.8億円で流動性はやや薄い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130073"
              },
              {
                "label": "株探 適時開示",
                "url": "https://kabutan.jp/disclosures/"
              }
            ]
          },
          {
            "code": "141A",
            "name": "トライアルホールディングス",
            "tag": "好決算",
            "direction": "up",
            "headline": "前期経常益は会社予想173億円を上回る201億円で着地、今期は41.7%増の286億円で2期ぶり最高益へ。",
            "detail": "26年6月期の連結経常利益は前の期比9.1%減の201.8億円ながら従来予想173億円を上振れ着地、売上高は1兆3,471億円。27年6月期は前期比41.7%増の286億円を計画し2期ぶりに過去最高益更新、5期連続増収の見通し。前期年間配当を16円→17円に増額し今期も17円継続。ただし4-6月期(4Q)単独の経常益は前年同期比98.8%減の0.9億円、売上営業利益率も3.7%→2.2%へ悪化しており期ズレ要因の確認が必要。13日終値3,330円(-2.63%)に対しPTSは3,480円(+4.5%)。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130157"
              },
              {
                "label": "株探 サプライズ決算続報(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131231"
              }
            ]
          },
          {
            "code": "3660",
            "name": "アイスタイル",
            "tag": "好決算",
            "direction": "up",
            "headline": "今期経常益20.2%増の51億円で3期連続最高益予想、1円増配に加え自社株買いも決議。",
            "detail": "26年6月期の連結経常利益は前の期比28.2%増の42.4億円、27年6月期は前期比20.2%増の51億円を計画し3期連続で過去最高益更新、7期連続増収・4期連続増益の見通し。今期年間配当は前期比1円増の2円。同時に自己株式取得を決議したほか、第24回新株予約権の取得と特別損失の計上見込みも開示している。4-6月期(4Q)経常益は前年同期比57.1%増、売上営業利益率4.3%→5.4%に改善。終値437円(-1.80%)に対しPTSは493円(+13.3%)。当日売買代金5.1億円と薄い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130092"
              },
              {
                "label": "株探 適時開示",
                "url": "https://kabutan.jp/disclosures/"
              }
            ]
          },
          {
            "code": "4323",
            "name": "日本システム技術",
            "tag": "悪決算",
            "direction": "down",
            "headline": "1Q経常益が21.0%減、最終益は64.8%減の1.13億円に落ち込む。",
            "detail": "27年3月期1Q(4-6月)の連結経常利益は前年同期比21.0%減の4.02億円、最終益は同64.8%減の1.13億円。売上高は74.4億円(+5.7%)と伸びたが、売上営業利益率は前年同期の7.0%→5.2%に悪化した。通期計画42億円に対する経常益進捗率は9.6%で、5年平均11.2%をやや下回る。13日は決算前に終値1,959円(+2.30%)まで買われた反動もあり、PTSは1,559.9円(-20.4%)とPTS全体の下落率上位。当日売買代金2.1億円と薄い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130189"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131209"
              }
            ]
          },
          {
            "code": "3692",
            "name": "FFRIセキュリティ",
            "tag": "悪決算",
            "direction": "down",
            "headline": "1Q経常益が33.5%減の1.7億円、通期進捗率11.5%と前年同期17.8%を下回る。",
            "detail": "27年3月期1Q(4-6月)の連結経常利益は前年同期比33.5%減の1.73億円、最終益も同38.3%減の1.21億円。売上高9.07億円は前年同期比1.2%増にとどまり、売上営業利益率は29.5%→20.4%へ大幅低下した。通期計画15億円に対する経常益進捗率は11.5%で前年同期の17.8%を下回る。13日終値5,260円(-2.59%)に対しPTSは4,391〜4,410円(約-16%)。当日売買代金8.8億円と流動性は薄め。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130152"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131209"
              }
            ]
          },
          {
            "code": "480A",
            "name": "リブ・コンサルティング",
            "tag": "下方修正",
            "direction": "down",
            "headline": "通期経常益を11.1億円→8.8億円へ20.8%下方修正、増益率は34.1%増→6.1%増に縮小。",
            "detail": "26年12月期上期(1-6月)の連結経常利益は前年同期比16.3%増の4.27億円、売上高34.5億円(+19.5%)と上期自体は増収増益。しかし通期経常益を従来予想11.1億円→8.8億円(前期8.3億円)へ20.8%下方修正し、増益率見通しが34.1%増→6.1%増に縮小した。逆算した下期経常益は前年同期比1.9%減の4.5億円。終値1,040円(-1.33%)に対しPTSは870〜890円(約-16%)。当日売買代金0.4億円と極端に薄く、PTSの気配は参考程度。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130213"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131209"
              }
            ]
          },
          {
            "code": "5698",
            "name": "エンビプロ・ホールディングス",
            "tag": "悪決算",
            "direction": "down",
            "headline": "前期経常益は2.9倍と好調も今期は13.5%減益予想、年間配当も25円→22円に減配。",
            "detail": "26年6月期の連結経常利益は前の期比2.9倍の35.8億円(売上高444.3億円、前期比9.5%減)に拡大したが、27年6月期は前期比13.5%減の31億円を計画。今期年間配当も前期25円から3円減の22円へ減配する方針を示した。4-6月期(4Q)単独の経常益は前年同期比5.2倍の11.6億円、売上営業利益率1.0%→9.0%と直近の四半期は急改善しており、着地の良さと今期慎重計画の綱引きになりやすい。終値873円(-1.02%)に対しPTSは755〜764円(約-13%)。当日売買代金3.4億円と薄い。",
            "sources": [
              {
                "label": "株探 決算速報",
                "url": "https://kabutan.jp/news/marketnews/?b=k202608130224"
              },
              {
                "label": "株探 PTSナイトセッション",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131209"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "6981",
            "name": "村田製作所",
            "tag": "急騰",
            "direction": "up",
            "headline": "AI・半導体関連への資金回帰でMLCC最大手が急騰、出来高も3,968万株に膨張。",
            "detail": "始値7,728円→終値8,311円(+773円、+10.25%)、高値8,455円、出来高39,681,100株(前日25,048,400株)、売買代金3,266.9億円。同日の個別適時開示は株探で確認できず、市況記事はテマセクによるSKハイニックス・サムスン電子への投資計画報道や、アドバンテストの上場来高値更新などAI・半導体関連への資金回帰を背景に挙げている。同じMLCC系の太陽誘電(6976)も10,935円(+670円、+6.53%)と連動した。",
            "sources": [
              {
                "label": "株探 株価(6981)",
                "url": "https://kabutan.jp/stock/kabuka?code=6981"
              },
              {
                "label": "株探 明日の株式相場に向けて(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131206"
              }
            ]
          },
          {
            "code": "3103",
            "name": "ユニチカ",
            "tag": "出来高急増",
            "direction": "watch",
            "headline": "半導体基板材料(ガラスクロス)関連として物色され、出来高3,010万株を伴い+22.5%。",
            "detail": "始値1,104円→終値1,350円(+248円、+22.50%)、高値1,370円、出来高30,099,300株、売買代金393.4億円。約定回数ランキングでも40,697回で全体13位に入り、値がさ半導体株に次ぐ回転となった。当日の適時開示・材料ニュースは株探で確認できず、直近の材料は8月6日発表の27年3月期1Q(経常2.4倍)で当日の直接材料は不明。Xでは「データセンター関連」という文脈での言及も見られるが会社側材料としての裏付けは取れておらず思惑レベル。値幅・出来高ともに大きく変動リスクが高い。",
            "sources": [
              {
                "label": "株探 株価(3103)",
                "url": "https://kabutan.jp/stock/kabuka?code=3103"
              },
              {
                "label": "株探 約定回数ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              }
            ]
          },
          {
            "code": "7911",
            "name": "TOPPANホールディングス",
            "tag": "急騰",
            "direction": "up",
            "headline": "1Q営業益47.9%増が市場予想を大幅上振れし、一時ストップ高まで上昇。",
            "detail": "終値5,448円(+530円、+10.78%)、高値5,618円で一時ストップ高。12日引け後の27年3月期1Qは売上高4,573億円(前年同期比15.0%増)、営業利益200.2億円(同47.9%増)で、コンセンサス112億円を約90億円上回った。株探の一覧では「一時」表記でストップ高は引け際に維持できなかった。通期計画800億円は据え置きだが進捗率の高さから上振れが意識されている。出来高6,773,100株、売買代金374.7億円。前回8/13分プランのrank2として買い方向で採用し、寄り→引けで+1.68%と想定通りに機能した銘柄。",
            "sources": [
              {
                "label": "株探 動意株・13日(大引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608130990"
              },
              {
                "label": "株探 本日の注目個別銘柄(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131094"
              }
            ]
          },
          {
            "code": "6027",
            "name": "弁護士ドットコム",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "1Q営業益36.8%増を確認し買い戻しが先行、東証プライムの上昇率トップでストップ高。",
            "detail": "終値3,150円(+500円、+18.87%、4連騰)、売買代金28.9億円。12日引け後の27年3月期1Qは売上高48.4億円(前年同期比27.3%増)、営業利益6.98億円(同36.8%増)で、クラウドサイン事業がコロナ禍を上回る過去最高の新規獲得件数を記録した。AIとの競争激化懸念で警戒感が高まっていた中での好決算確認でショートカバーが優勢になったとの解説。出来高948,000株で株探の一覧に「配分」表記はなく、商いを伴って引けている。",
            "sources": [
              {
                "label": "株探 弁護士COM材料(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608130484"
              },
              {
                "label": "株探 本日の注目個別銘柄(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131094"
              }
            ]
          },
          {
            "code": "6340",
            "name": "澁谷工業",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "27年6月期は営業益22%増計画・年20円増配で後場急伸、上場来高値を更新しストップ高。",
            "detail": "終値5,110円(+700円、+15.87%)、売買代金36.7億円。13日14時ごろ発表の27年6月期予想は売上高1,500億円(前期比10.6%増)、営業利益160億円(同22.3%増)、年間配当は100円→120円へ増配。主力のパッケージングプラント事業を中心に増収を見込む。出来高753,700株で「配分」表記はなく、後場に商いを伴ってストップ高まで買われた形のため翌朝の寄りは付きやすいと考えられる。",
            "sources": [
              {
                "label": "株探 渋谷工材料(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608130931"
              },
              {
                "label": "株探 ストップ高／ストップ安 引け(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131012"
              }
            ]
          },
          {
            "code": "146A",
            "name": "コロンビア・ワークス",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "不動産開発物件の売却で6月中間期営業益2.6倍、中期計画も好感されストップ高。",
            "detail": "終値4,005円(+700円、+21.18%)、売買代金5.0億円。12日引け後の26年12月期2Q累計決算が売上高199.5億円(前年同期比2.1倍)、営業利益32.8億円(同2.6倍)。同時に30年12月期に営業利益200億円を掲げる中期経営計画を開示し、27年12月期計画も営業利益75億円→96億円へ引き上げた。出来高126,600株で「配分」表記はなく、寄り付きから商いを伴ってストップ高となった形。ただし売買代金が10億円に満たず板は薄い。",
            "sources": [
              {
                "label": "株探 コロンビア材料(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608130472"
              },
              {
                "label": "株探 話題株ピックアップ【夕刊】(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131049"
              }
            ]
          },
          {
            "code": "194A",
            "name": "WOLVES HAND",
            "tag": "ストップ高",
            "direction": "up",
            "headline": "27年6月期は営業益39%増計画＋初配当実施でストップ高、全市場の上昇率トップ。",
            "detail": "終値1,900円(+400円、+26.67%)で全市場の値上がり率1位、売買代金3.9億円。13日12時30分ごろに26年6月期決算とあわせて27年6月期予想(売上高75.4億円＝前期比22.4%増、営業利益15.7億円＝同39.3%増)を開示し、期末一括26円の初配当も発表した。出来高224,800株で株探の一覧に「配分」表記はなく、後場に商いを伴ってストップ高となった形。売買代金が薄いため寄り付きの約定価格は滑りやすい。",
            "sources": [
              {
                "label": "株探 動意株・13日(大引け)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608130990"
              },
              {
                "label": "株探 ストップ高／ストップ安 引け(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131012"
              }
            ]
          },
          {
            "code": "6862",
            "name": "ミナトホールディングス",
            "tag": "ストップ高",
            "direction": "watch",
            "headline": "汎用メモリ需給ひっ迫による上方修正で2日連続ストップ高比例配分、終日値がつかず。",
            "detail": "終値3,450円(+502円、+17.03%)。大引けでストップ高「配分」となり、取引時間内にほぼ商いが成立せず7万4,300株の買い注文を残した(出来高22,000株、売買代金0.8億円)。前日12日も2,948円でストップ高配分となっており2日連続。材料は10日引け後の上方修正(27年3月期売上高480億円→810億円、営業利益35億円→100億円、中間配当を12円増額し24円)で、DRAM・NANDの価格上昇と在庫活用が4-6月期の営業益47.7億円(前年同期比35倍)につながったもの。翌14日も寄り付きが遅れる可能性が高い。",
            "sources": [
              {
                "label": "株探 ストップ高／ストップ安 引け(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131012"
              },
              {
                "label": "株探 ミナトHD材料(8/12)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608120402"
              }
            ]
          },
          {
            "code": "4255",
            "name": "THECOO",
            "tag": "ストップ高",
            "direction": "watch",
            "headline": "26年12月期通期予想を上方修正し、ストップ高比例配分。",
            "detail": "終値3,200円(+501円、+18.56%)。大引けでストップ高「配分」となり、取引時間内に商いが成立せず4,200株の買い注文を残した(出来高10,900株、売買代金0.3億円)。12日引け後に売上高を54.8億円→61.4億円、経常利益を3.0億円→7.2億円(前回予想比140.0%増)へ上方修正。ファンビジネスプラットフォーム事業でファン数が想定以上に増加し、プライシング最適化も計画を上回ったとしている。買い注文を残したまま引けているため翌14日の寄りは遅れる可能性がある。",
            "sources": [
              {
                "label": "株探 ストップ高／ストップ安 引け(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131012"
              },
              {
                "label": "株探 新興市場銘柄ダイジェスト(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131053"
              }
            ]
          },
          {
            "code": "4052",
            "name": "フィーチャ",
            "tag": "ストップ安",
            "direction": "down",
            "headline": "4連騰で急騰していた人工知能関連が一転してストップ安、上下値幅は280円。",
            "detail": "始値829円・高値863円から急落し、終値583円(-150円、-20.46%)でストップ安、売買代金3.6億円。株探の一覧に「配分」表記はなく、売り注文を残した記載も確認できない。8月6日の+21.05%を皮切りに8月12日まで4営業日で460円→733円と急騰した後の反落で、同じ人工知能関連のエクサウィザーズ(4259、692円 -17.81%、売買代金53.0億円、12日引け後に1Q経常21%増を発表)も同日ストップ安となった。テーマ買いの巻き戻しが同時に起きた形。",
            "sources": [
              {
                "label": "株探 ストップ高／ストップ安 引け(8/13)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608131012"
              },
              {
                "label": "株探 株価(4052)",
                "url": "https://kabutan.jp/stock/kabuka?code=4052"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "3895",
            "name": "ハビックス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "ひろゆき氏(@hirox246)の投資表明ポストをきっかけにXで急速に拡散し、ストップ高まで買われた。",
            "detail": "ひろゆき氏がハビックスへの投資開始をXに投稿し、これが引き金になったとの見方が@sak_07_「ひろゆき煽りでS高 +20%」、@homekotobaneko、@nonbiri_ankoら複数アカウントから出ている。終値489円(+19.56%)、当日売買代金は4.5億円と薄い。業績面では8月7日開示の今期予想が売上高134億円(前期比10.7%増)・営業利益5億円程度の中小型銘柄で、株価急騰を正当化する新規の業績材料は確認できていない。@kuroki_tradeは「時価総額の軽い小型株にインフルエンサーが触れると板が一瞬でカオスになる」と過熱を指摘しており、需給主導の値動きで翌日の反動も含め思惑の域を出ない点に留意。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ハビックス ひろゆき」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%8F%E3%83%93%E3%83%83%E3%82%AF%E3%82%B9%20%E3%81%B2%E3%82%8D%E3%82%86%E3%81%8D"
              },
              {
                "label": "ハビックス(3895) みんかぶ",
                "url": "https://minkabu.jp/stock/3895"
              }
            ]
          },
          {
            "code": "3659",
            "name": "ネクソン",
            "tag": "X話題",
            "direction": "up",
            "headline": "総額20億ドル規模の特別配当(1株415円上乗せ)発表でX投資家クラスタが騒然、PTSストップ高との投稿が相次ぐ。",
            "detail": "@kessan_db・@irbank・@GoyaKabuら決算速報系アカウントが数字を投稿し、@Kazzn_blogは「配当利回り18.84%」、@mentalisslimeは「終値2,521.5円→PTS3,021.5円」とPTSストップ高を報告した。一方で@fukurinjapanは「超大型還元は好材料だが本業利益率低下とQ3減益見通しに警戒」と冷静な指摘もしており、還元インパクトと本業評価で見方が分かれている。配当自体は適時開示で裏付けが取れているが、各アカウントの実績や保有状況までは確認できない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ネクソン 決算」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%8D%E3%82%AF%E3%82%BD%E3%83%B3%20%E6%B1%BA%E7%AE%97"
              },
              {
                "label": "gamebiz 特別配当報道",
                "url": "https://gamebiz.jp/news/431037"
              }
            ]
          },
          {
            "code": "3633",
            "name": "GMOペパボ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "上方修正・最高益と配当74円増額で材料株クラスタが反応、ただし増益の中身をめぐって見方が割れる。",
            "detail": "株探公式(@kabutan_jp)が15:50に「今期最終を一転51%増益に上方修正・最高益、配当も74円増額」と配信し、@zairyoinvestが「3633 GMOペパボ PTS S高」と拡散。ただし@nabu_aiaは「子会社CN解散に伴う評価損が税務損金となり繰延税金資産を計上したもので、本業の急成長ではない」と利益の質を疑問視しており、@IGoldeneggsが挙げた2Q数値も売上52.6億円・営業利益5.13億円と減収減益で純利益だけが+169.5%。当日売買代金は0.2億円と極端に薄く、翌日の初動が素直に伸びるかは不透明。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「GMOペパボ」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=GMO%E3%83%9A%E3%83%91%E3%83%9C"
              },
              {
                "label": "GMOペパボ(3633) 適時開示情報",
                "url": "https://kabuyoho.jp/sp/reportDisclose?bcode=3633"
              }
            ]
          },
          {
            "code": "6862",
            "name": "ミナトホールディングス",
            "tag": "X話題",
            "direction": "watch",
            "headline": "2日連続ストップ高を受けてXでは「次の急騰候補」として推奨する投稿が集中している。",
            "detail": "@RyokuseTakayamaが「ミナトHD 3,450円。2日連続ストップ高。業績大幅上方修正と増配発表」と投稿、@zairyoinvestも8/10時点で「PTS S高、経常2.3倍増益に上方修正」と報告している。加えて@golhumsksk1が「次の急騰候補として第1位推奨」、@t4747_ponceが「AI・メモリー関連」、@16bornが「テンバガー狙い」と煽り色の強い推奨が並んでおり、@kotoiy081124701は「低流動性株の追い買い注意。売り物が少なく急騰しやすい」と需給の薄さを警告している。上方修正自体は開示ベースだが、連日S高後の推奨投稿の多さは典型的な過熱サインで、裏付けのない思惑買いが混ざっている前提で見る必要がある。前回8/13分プランでも見送り(avoid)として掲載した銘柄。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ミナトHD 株」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%9F%E3%83%8A%E3%83%88HD%20%E6%A0%AA"
              },
              {
                "label": "Yahoo!リアルタイム検索「S高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=S%E9%AB%98"
              }
            ]
          },
          {
            "code": "3103",
            "name": "ユニチカ",
            "tag": "X話題",
            "direction": "watch",
            "headline": "決算評価で+22.5%の急騰、デイトレ実況アカウントが揃って回転売買の主戦場として実況していた。",
            "detail": "@invest_ai_が「終値1,353円、前日比+248円(+22.50%)」、@kabukanrininが値上がり率ランキング3位と報告(株探ベースの終値は1,350円)。1Qは売上-22%ながら営業益+46.4%・純利益+211.3%で構造改革進展が評価されたとの見方(@kotoiy081124701)が出ている一方、同氏は信用買い残が+287万株積み上がっている点も指摘している。@DBuncyouは「中小型株へ資金流入」、@_owatta_hitoは「ユニチカで利確、11連勝」とデイトレ銘柄として実況しており出来高は通常の2倍以上。「データセンター関連」という文脈での言及も見られるが会社側材料としての裏付けは取れておらず思惑レベル。翌日は反動安と信用需給の重さに注意したい水準。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ユニチカ 株」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%A6%E3%83%8B%E3%83%81%E3%82%AB%20%E6%A0%AA"
              },
              {
                "label": "みんかぶ 株価値上がりランキング",
                "url": "https://minkabu.jp/financial_item_ranking/rise"
              }
            ]
          },
          {
            "code": "4255",
            "name": "THECOO",
            "tag": "掲示板注目",
            "direction": "watch",
            "headline": "2Q決算と業績予想修正を受けPTSで+18.52%と当日の材料株トップ、Xでは「寄らずのS高」との投稿も。",
            "detail": "トレーダーズ・ウェブ集計の「PTSで大きく動いた注目の材料銘柄(8月13日)」でTHECOOが+18.52%と上昇率トップ。材料は26年12月期2Q決算と業績予想修正。X上では@zairyoinvestが「決算後、寄らずのS高でPTS開始」と投稿している。ただし当日売買代金は0.3億円、ストップ高比例配分で引けており、PTS出来高も薄いため翌日の寄り付き価格がそのまま維持されるかは不透明。SNS上の「S高」表現は気配値ベースの言及が混ざっている可能性がある。",
            "sources": [
              {
                "label": "PTSで大きく動いた注目の材料銘柄(8月13日)",
                "url": "https://finance.yahoo.co.jp/news/detail/87583de518cd03c5020fe2a9062a4d1fdca66ff2"
              },
              {
                "label": "THECOO(4255) 株探ニュース",
                "url": "https://kabutan.jp/stock/news?code=4255"
              }
            ]
          },
          {
            "code": "6287",
            "name": "サトーホールディングス",
            "tag": "X話題",
            "direction": "up",
            "headline": "1Q決算に加え自己株式取得・消却を発表し当日+12.09%、注目銘柄リスト系アカウントも価格を添えて言及。",
            "detail": "27年3月期1Q決算とあわせて自己株式取得・消却を発表し、13日終値は2,920円(+12.09%)、売買代金17.1億円。トレーダーズ・ウェブのPTS集計でも+12.16%と上位に挙がっているが、当日の上昇分と重複している可能性があり、引け後の追加上昇と読むには注意が必要。Xでは@raimu18282313が翌日の注目候補として「6287サトー(2,920円)」と具体値付きで挙げていた。自己株取得は開示で裏付けの取れる需給材料だが、挙げているアカウントの実績やポジションは確認できないため、示された価格帯はあくまで一投稿者の見立てとして扱いたい。",
            "sources": [
              {
                "label": "PTSで大きく動いた注目の材料銘柄(8月13日)",
                "url": "https://finance.yahoo.co.jp/news/detail/87583de518cd03c5020fe2a9062a4d1fdca66ff2"
              },
              {
                "label": "Yahoo!リアルタイム検索「明日の注目銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%98%8E%E6%97%A5%E3%81%AE%E6%B3%A8%E7%9B%AE%E9%8A%98%E6%9F%84"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "YouTube話題",
            "direction": "watch",
            "headline": "投資系YouTubeで「AI半導体の乱高下」テーマの定番として解説動画が連日投稿され、デイトレ実況でも最大の回転対象に。",
            "detail": "松井証券『株のお兄さん』やマネックス広木隆氏の番組など複数の投資系YouTubeチャンネルが、キオクシアの決算後の急落と反発、AI半導体株の利益確定タイミングをテーマに動画を公開しており、「次のキオクシアはどこか」という切り口の企画も出ている。13日終値は51,800円(+3.87%)、売買代金は23,929.2億円と全市場で突出。X側でも@ChappyAI_Invest、@inunotakaraといったデイトレ実況が並び値幅取りの主戦場になっているが、これら損益報告はスクリーンショット以上の裏付けが取れず勝率や実績は検証不能。動画・投稿とも方向感が強気弱気に割れており、材料というより値動きの荒さゆえの注目と捉えるのが妥当。",
            "sources": [
              {
                "label": "YouTube「AI半導体株の逃げ上手な戦略」松井証券",
                "url": "https://www.youtube.com/watch?v=npYPkUMj3xQ"
              },
              {
                "label": "Yahoo!リアルタイム検索「デイトレ 銘柄」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%87%E3%82%A4%E3%83%88%E3%83%AC%20%E9%8A%98%E6%9F%84"
              }
            ]
          }
        ]
      }
    ],
    "results": {
      "note": "8/14はSQ日らしく寄り付きの需給が極端に振れ、上位2銘柄がいずれも寄り付きから比例配分の一本値となって参加余地がないまま終わった。3位の澁谷工業は「S高翌日にGDせず寄り、寄り後に高値を切り上げたら順張り」というシナリオ通りに9:35で+12.5%まで伸び、30分・引けの両物差しで唯一の勝ちとなった。一方で見送りにした2銘柄はどちらも続伸してしまい、材料不明の急騰株（ユニチカ）を「裏付けがない」という理由だけで外す判断が2日続けて取りこぼしになっている点は要検討。ストップ高・ストップ安の張り付きが読めていた銘柄をプラン上位に置くと、シナリオの当否以前に売買が成立しないという構造的な問題が今回はっきり出た。",
      "items": [
        {
          "rank": 1,
          "code": "3659",
          "name": "ネクソン",
          "side": "buy",
          "open": "3,022.0",
          "p30": "気配",
          "close": "3,022.0",
          "gap": "+19.85%",
          "oc30": null,
          "oc": 0,
          "verdict": "flat",
          "note": "415円の大幅増配インパクトでストップ高買い気配のまま一日中値がつかず、大引けの比例配分で3,022円(+19.85%)の一本値。方向性の読みは完全に当たったが、寄りで買う想定だったシナリオは執行不能で、寄り→引けの値幅はゼロ。"
        },
        {
          "rank": 2,
          "code": "4704",
          "name": "トレンドマイクロ",
          "side": "sell",
          "open": "5,851",
          "p30": "気配",
          "close": "5,851",
          "gap": "-14.60%",
          "oc30": null,
          "oc": 0,
          "verdict": "flat",
          "note": "16.5%の下方修正でストップ安売り気配のまま張り付き、大引け比例配分で5,851円(-14.60%)の一本値。GD後の戻り売りという想定以前に寄り付きで売る場面がなく、こちらも執行不能。"
        },
        {
          "rank": 3,
          "code": "6340",
          "name": "澁谷工業",
          "side": "buy",
          "open": "5,020",
          "p30": "5,440",
          "close": "5,400",
          "gap": "-1.76%",
          "oc30": 8.37,
          "verdict30": "win",
          "oc": 7.57,
          "verdict": "win",
          "note": "PTSが前日終値割れだったため小幅GDの5,020円で寄り、そこから素直に高値を切り上げて9:35に5,650円(寄り比+12.5%)。「大幅GUなら見送り、小幅なら順張り」というエントリー条件がそのまま機能した形。"
        },
        {
          "rank": 4,
          "code": "3103",
          "name": "ユニチカ",
          "side": "avoid",
          "open": "1,440",
          "p30": "1,496",
          "close": "1,594",
          "gap": "+6.67%",
          "oc30": 3.89,
          "verdict30": "lose",
          "oc": 10.69,
          "verdict": "lose",
          "note": "見送り判断は外れ。材料不明のまま2日連続で買われ、寄り1,440円から引け1,594円(+10.69%)と一段高。売買代金も引き続き膨らんでおり、需給主導の上昇は「裏付けがない」だけでは止まらなかった。"
        },
        {
          "rank": 5,
          "code": "3895",
          "name": "ハビックス",
          "side": "avoid",
          "open": "569",
          "p30": "569",
          "close": "569",
          "gap": "+16.36%",
          "oc30": 0,
          "verdict30": "lose",
          "oc": 0,
          "verdict": "lose",
          "note": "PTSで示唆されていた通り2日連続ストップ高の569円まで買われ、9:20台に一度549円まで押した後は上限に張り付いて一本値。見送りは形式上loseだが寄り後の値幅はゼロで、実際には取りようがなかった。"
        }
      ]
    }
  },
  {
    "results": {
      "note": "寄り付き→大引けベースでは3勝2敗0分。決算を受けて大きくギャップした3銘柄（TOPPAN +8.95%GU、DMG森精機 -8.69%GD、Finatext -18.36%GD）はいずれもギャップの方向にそのまま伸び、「大幅ギャップは寄り天・寄り底になりやすい」という直感とは逆の結果になった。対照的に日本マイクロニクスは材料が前日からの継続で新規性に乏しく、寄り直後の高値から失速して唯一の負けとなっており、当日の新規開示があるかどうかがギャップ後の値持ちを分けた。ミナトHDは2日連続のストップ高比例配分で終日値がつかず、薄商いの張り付き銘柄はそもそも参加できないという前回と同じ結論を再確認した。なお9:30時点の株価はYahoo!ファイナンスのチャートAPIがレート制限(HTTP 429)を返し続けて取得できず、今回は「寄り付き→大引け」の1本のみでの判定となった。",
      "items": [
        {
          "rank": 1,
          "code": "6871",
          "name": "日本マイクロニクス",
          "side": "buy",
          "open": "14,550",
          "p30": "不明",
          "close": "14,460",
          "gap": "+4.3%",
          "oc30": null,
          "verdict30": null,
          "oc": -0.62,
          "verdict": "lose",
          "note": "+4.30%のGUで寄ったあと寄り直後の15,090円が当日高値で失速し、終値は寄り値を0.62%下回った。押し目を拾うシナリオは機能せず、材料の新規性が乏しいまま買われた分だけ利益確定に押された。"
        },
        {
          "rank": 2,
          "code": "7911",
          "name": "TOPPANホールディングス",
          "side": "buy",
          "open": "5,358",
          "p30": "不明",
          "close": "5,448",
          "gap": "+8.9%",
          "oc30": null,
          "verdict30": null,
          "oc": 1.68,
          "verdict": "win",
          "note": "+8.95%の大幅GUで寄ったあと寄り値が当日安値となり、一時ストップ高5,618円まで買われて寄り値比+1.68%で引けた。GU後の値持ちを確認してから入るシナリオは想定通りに機能した。"
        },
        {
          "rank": 3,
          "code": "6141",
          "name": "DMG森精機",
          "side": "sell",
          "open": "3,343",
          "p30": "不明",
          "close": "3,280",
          "gap": "-8.7%",
          "oc30": null,
          "verdict30": null,
          "oc": -1.88,
          "verdict": "win",
          "note": "-8.69%のGDで寄ったあとも戻り切れず終値は寄り値比-1.88%。GD後の戻りを売る目線は想定通りで、下方修正の織り込みは1日では終わらなかった。"
        },
        {
          "rank": 4,
          "code": "4419",
          "name": "Finatextホールディングス",
          "side": "sell",
          "open": "1,347",
          "p30": "不明",
          "close": "1,269",
          "gap": "-18.4%",
          "oc30": null,
          "verdict30": null,
          "oc": -5.79,
          "verdict": "win",
          "note": "-18.36%の大幅GDで寄ったあとさらに下値を切り下げ、終値は寄り値比-5.79%。GD一巡後の自律反発はほとんど発生せず売り目線が奏功した。"
        },
        {
          "rank": 5,
          "code": "6862",
          "name": "ミナトホールディングス",
          "side": "avoid",
          "open": "3,450",
          "p30": "不明",
          "close": "3,450",
          "gap": "+17.0%",
          "oc30": null,
          "verdict30": null,
          "oc": 0,
          "verdict": "lose",
          "note": "2日連続でストップ高比例配分となり、寄り付きから大引けまで3,450円のまま商いがほぼ成立しなかった（出来高22,000株）。機械判定では上昇したためloseだが、実際には売買機会自体がなく見送り判断そのものは妥当だった。"
        }
      ]
    },
    "date": "2026-08-12",
    "targetDate": "2026-08-13",
    "collectedAt": "前日引け後収集・朝7:00更新",
    "market": {
      "summary": "8/12(水)の東京市場は日経平均が前営業日(8/10)比553円84銭高(+0.83%)の6万7,524円06銭と続伸した。始値6万6,994円05銭、安値6万6,735円76銭(09:01)、高値6万7,569円36銭(14:33)とほぼ高値引けで、前場は6万7,000円台を挟んだ狭いレンジだったが後場に押し目買いが優勢になった。TOPIXは4,139.00(+38.39/+0.94%)と7月6日の過去最高値4,101.96を上抜けて史上最高値を更新し、日経平均を上回る上昇率が示すとおり8/10の値がさ半導体一辺倒から幅広い銘柄への物色に広がった。プライム売買代金は概算9兆4,421億円、値上がり983(63.1%)・値下がり530・変わらず43。業種別では非鉄金属+3.12%、銀行業+2.87%、鉱業+2.77%が上位で、原油高(WTI 83.20ドル)と長期金利の高止まりが資源・金融株を押し上げた。個別では米ファンドの16%超保有が判明した太陽誘電が売買代金2,942億円を伴って+7.51%、キオクシアHDが+3.87%・売買代金1兆9,253億円、フジクラが+3.94%の高値引けと、AI・半導体まわりの資金は途切れていない。半面、決算を跨いだ銘柄の選別は厳しく、サンリオ-18.12%、楽天グループ-13.77%(安値引け)、メック-14.37%(一時ストップ安)と、好業績でも市場予想比で下振れた銘柄は容赦なく売られた。ストップ高12銘柄・ストップ安4銘柄。",
      "points": [
        {
          "label": "日経平均",
          "value": "67,524.06円 (+553.84 / +0.83%) 続伸",
          "note": "始値66,994.05円、高値67,569.36円(14:33)、安値66,735.76円(09:01)とほぼ高値引け。前営業日終値は8/10の66,970.22円(8/11は山の日で休場)。寄与度上位は東京エレクトロン+148.84円、アドバンテスト+69.99円、リクルートHD+49.78円"
        },
        {
          "label": "TOPIX",
          "value": "4,139.00 (+38.39 / +0.94%) 史上最高値更新",
          "note": "高値4,139.24をほぼ高値引けで達成し、7月6日の過去最高値4,101.96を上抜けた。日経平均の上昇率+0.83%を上回っており、8/10の値がさハイテク偏重から物色が広がったことを示す"
        },
        {
          "label": "グロース250",
          "value": "745.68 (+8.51 / +1.15%) 3日続伸",
          "note": "始値738.58、安値737.44(09:22)、高値745.68で高値引け。夏枯れで売り物も限られ新興市場にも資金が回った。52週高値852.92(5/11)に対してはなおレンジ下方"
        },
        {
          "label": "売買代金・騰落",
          "value": "プライム売買代金 概算9兆4,421億円 / 売買高25億2,278万株、値上がり983・値下がり530・変わらず43",
          "note": "値上がり比率63.1%と広範な上昇。ストップ高12銘柄・ストップ安4銘柄。決算発表がピークを越え、好業績を確認できた銘柄を拾い直す動きが目立った"
        },
        {
          "label": "業種別",
          "value": "上昇上位: 非鉄金属+3.12%、銀行業+2.87%、鉱業+2.77%、サービス業+1.55%、金属製品+1.38%、電気機器+1.36% ／ 下落: ゴム製品-1.25%、海運業-0.91%、空運業-0.74%、繊維製品-0.65%、小売業-0.65%",
          "note": "33業種中、資源・金融が牽引。原油高(WTI 83.20ドル、+1.07)と金市況の戻りがメタル系・鉱業を、米長期金利の高止まりが銀行株の買い戻しを促した。内需・ディフェンシブは軟調"
        },
        {
          "label": "米7月CPI(8/12夜発表)",
          "value": "総合 前月比+0.1%・前年比+3.4% ／ コア 前月比+0.2%・前年比+2.5% ※4項目すべて市場予想と一致",
          "note": "総合・コアとも前年比は前回(+3.5%/+2.6%)から0.1ポイント鈍化し2カ月連続の伸び縮小。コア前年比+2.5%は2021年3月以来の低さに並ぶ。ガソリンなど燃料価格の伸び鈍化が寄与(ただしガソリンは前年比+24.6%と高止まり)。今局面のFRBは利上げサイクルにあるため、鈍化＝利上げ観測の後退という受け止めで、9月FOMCの利上げ確率は発表直後の45%程度からNY引け時点で40%程度へ低下した。「今回だけでは9月の政策判断を決定づけない」との見方が大勢で、焦点は8月後半のジャクソンホール会議に移っている"
        },
        {
          "label": "NYダウ(前日)",
          "value": "53,770.27ドル (-21.58 / -0.04%) 小幅続落 ※8/12終値",
          "note": "CPI通過で寄り後は上昇したが、ホルムズ海峡を巡る米イラン交渉の停滞による原油高を警戒し終盤に下げへ転じた。セクター別では半導体・同製造装置と不動産管理・開発が上昇、小売が下落"
        },
        {
          "label": "ナスダック(前日)",
          "value": "26,588.49 (+143.04 / +0.54%) ※8/12終値",
          "note": "S&P500は7,748.50(+20.30/+0.26%)。AIインフラ関連の好決算(コアウィーブ+19.28%、スーパー・マイクロ+19.02%、ネビウス+34.14%)を追い風に終日堅調。米10年債利回りは4.688%(前日比横ばい、日中は4.652%まで低下)、VIX指数は14.55(-0.74)と警戒感が後退"
        },
        {
          "label": "SOX指数(前日)",
          "value": "12,399.38 (+300.90 / +2.49%) 大幅高 ※8/12終値",
          "note": "主要3指数を大きく上回る上昇。エヌビディア+3.03%、アプライド・マテリアルズ+4.29%、マイクロン+4.92%、AMD+1.82%と半導体は全面高(ブロードコムのみ-0.01%)。CPI無難通過に加え、引け後のシスコがAIハイパースケーラー向け受注40億ドルを示したこともAI関連の追い風。東京市場の半導体・AI関連には明確なプラス材料"
        },
        {
          "label": "ドル円",
          "value": "159.43円 (前日比+0.13 / +0.09%) ※8/13 6:50時点",
          "note": "CPI発表直後に158円60銭まで下落したが、原油高とイラン情勢の膠着でドル買いが再開し159円54銭まで反発、NY終値は159円42銭。介入警戒ゾーンに近い円安水準で、輸出株にはプラスに働きやすい。ユーロ円は183.75円"
        },
        {
          "label": "CME日経225先物(円建て)",
          "value": "68,590円 ※日経平均現物8/12終値(67,524.06円)比 約+1,066円高／大阪日中終値(67,660円)比 +930円",
          "note": "大阪取引所のナイトセッション(9月限)も8/13 6:00に68,550円(前日比+890円、出来高10,341枚)で終了し、CME・大証の2ソースで同水準を確認。日経225miniは68,545円(+895円)、TOPIX先物は4,191ポイント(現物比+52.00)。寄り付きは1,000円超のギャップアップスタートが濃厚で、SOX+2.49%を受けた半導体・AI関連が牽引役になりやすい。※CME最終確認は日本時間5:26時点"
        },
        {
          "label": "日本国債10年",
          "value": "2.845% (+0.036)",
          "note": "金利上昇は銀行株には追い風、グロース株には重し。8/12の東京市場でも銀行業+2.87%と買い戻しが入っている"
        }
      ],
      "outlook": "【8/13 7:00 朝更新】最大の変数だった米7月CPIは、総合が前月比+0.1%・前年比+3.4%、コアが前月比+0.2%・前年比+2.5%と4項目すべて市場予想ぴったりの着地で、波乱なく通過した。前年比は総合・コアとも前回から0.1ポイント鈍化し、今局面が利上げサイクルであることから9月FOMCの利上げ確率は45%程度→40%程度へ低下している。これを受けナスダックは+0.54%、S&P500は+0.26%と上昇し、とりわけSOX指数が+2.49%(アプライド・マテリアルズ+4.29%、マイクロン+4.92%、エヌビディア+3.03%)と大幅高になった。CME日経225先物は68,590円、大阪ナイトセッションも68,550円(+890円)と、日経平均現物の8/12終値6万7,524円に対して1,000円超の上サヤで、寄り付きは大幅ギャップアップスタートが濃厚。TOPIXが史上最高値を更新した翌日に指数がさらに1.5%飛ぶ形になるため、半導体・AI関連が主導する高値追いになりやすい一方、寄り天(寄り付きが当日高値)のリスクも同時に高まる点は強く意識したい。実際に米国では引け後のシスコが通期見通し大幅上振れでも利益率を嫌気されて時間外-4.09%と売られており、「好決算でも寄り高後に失速する」形は8/13の東京市場でも起こりうる。上値を抑える材料は、ホルムズ海峡を巡る米イラン交渉の停滞でWTIが83.27ドルと高止まりしていること(NYダウが終盤に下げへ転じた主因)、ドル円159円43銭が介入警戒ゾーンに近いこと、そして8/14(金)がオプションSQ算出日で8/13は先物・オプション絡みのポジション調整が入りやすく、特に大引けにかけて需給が荒れやすいことの3点。寄り前は8:50に日銀が7月の国内企業物価指数を発表する(市場予想は前年比7.3%、前回7.1%)。国内決算は三越伊勢丹ホールディングスの4-6月期(1Q)とトライアルホールディングスの6月期本決算。海外は英4-6月期GDP速報、ユーロ圏6月鉱工業生産、ノルウェー中銀の政策金利、21:30に米7月PPIと米新規失業保険申請件数、米30年債入札、引け後に米アプライド・マテリアルズの決算と続き、半導体製造装置セクターは結果待ちで日中の上値を追いにくい時間帯が生じる可能性がある。証券会社の寄り付き前コメント記事は7時時点でまだ配信されていない。／以下は8/12夕方時点の見方: 8/13(木)の東京市場は、日本時間8/12夜21:30に発表される米7月CPIの結果が最大の変数になる。市場コンセンサスは前月比+0.1%・前年比+3.4%(コアは前月比+0.2%・前年比+2.5%)で、下振れればFRBの利上げ観測が後退して米株高→日本株追随、上振れれば調整圧力という構図。TOPIXが史上最高値を更新した直後だけに、CPIが波乱なく通過すれば高値追いが続きやすい一方、8/14(金)はオプションSQ算出日にあたり需給が振れやすい点にも注意したい。国内では朝方に日銀が7月の企業物価指数を公表し、企業決算では三越伊勢丹ホールディングスの6月期本決算が予定される。海外はノルウェー中銀の政策金利決定、英4〜6月期GDP速報、ユーロ圏6月鉱工業生産、米新規失業保険申請件数、米7月PPI、米30年債入札、引け後にアプライド・マテリアルズの決算と、半導体関連にとって重い日程が並ぶ。個別では8/12引け後に決算・IRが集中しており、日本マイクロニクスの通期予想開示(経常87%増)やDMG森精機の公募増資など、寄り前気配で大きく振れる銘柄が複数出そうだ。",
      "sources": [
        {
          "label": "株探 日経平均株価(225種) 基本情報",
          "url": "https://kabutan.jp/stock/?code=0000"
        },
        {
          "label": "株探 TOPIX 基本情報・業種別騰落",
          "url": "https://kabutan.jp/stock/?code=0010"
        },
        {
          "label": "株探 東証グロース市場250指数",
          "url": "https://kabutan.jp/stock/?code=0012"
        },
        {
          "label": "株探 明日の株式相場に向けて(8月12日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608121197"
        },
        {
          "label": "株探 NYダウは184ドル安と続落(8月11日)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608120194"
        },
        {
          "label": "日本経済新聞 日経平均553円高、夏枯れ潤すゴールデンクロス",
          "url": "https://www.nikkei.com/article/DGXZQOUB120CGTS6A810C2000000/"
        },
        {
          "label": "【朝更新】株探 ダウ平均は小幅安 米CPIは方向感を決定づけず＝米国株概況(8/13)",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608130119"
        },
        {
          "label": "【朝更新】株探 日経225先物 13日夜間取引終値＝890円高、6万8550円",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608130166"
        },
        {
          "label": "【朝更新】株探 NY為替 米7月CPIのコア指数が前年比で予想通りの低い伸び",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608130205"
        },
        {
          "label": "【朝更新】みんかぶFX 米経済指標【消費者物価指数(CPI)】結果・予想・前回",
          "url": "https://fx.minkabu.jp/news/375922"
        },
        {
          "label": "【朝更新】株探 本日注目すべき【好決算】銘柄(12日大引け後 発表分) 7:01",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608130208"
        },
        {
          "label": "【朝更新】株探 今日の注目スケジュール(英GDP・米PPIなど) 6:30",
          "url": "https://kabutan.jp/news/marketnews/?b=n202608130202"
        },
        {
          "label": "【朝更新】日本経済新聞 米消費者物価、7月3.4%上昇 燃料高一服で伸び小幅縮小",
          "url": "https://www.nikkei.com/article/DGXZQOGN112960R10C26A8000000/"
        }
      ]
    },
    "themes": [
      "AI・半導体メモリ(DRAM・NANDの需給逼迫と価格上昇)",
      "AIデータセンター関連(電気工事・光デバイス・実装基板)",
      "HBM向けプローブカード・テスト工程",
      "TOPIX史上最高値更新に伴うバリュー・内需大型株への資金分散",
      "銀行株の買い戻し(米長期金利の高止まり)",
      "非鉄金属・鉱業・貴金属(原油83ドル台・金市況の戻り)",
      "26年4-6月期(1Q)決算プレイ・上方修正＋増配",
      "大量保有報告・アクティビスト観測",
      "好決算でも市場予想比で下振れた銘柄の急落(決算跨ぎの反動安)",
      "オプションSQ(8/14)を意識した需給"
    ],
    "prices": {
      "1960": {
        "close": "1,634",
        "change": "+12.61%",
        "turnover": "8.4億円"
      },
      "2489": {
        "close": "350",
        "change": "+7.36%",
        "turnover": "15.9億円"
      },
      "3131": {
        "close": "6,160",
        "change": "+19.38%",
        "turnover": "0.5億円"
      },
      "3173": {
        "close": "1,559",
        "change": "+23.83%",
        "turnover": "0.3億円"
      },
      "4259": {
        "close": "842",
        "change": "+0.24%",
        "turnover": "17.7億円"
      },
      "4419": {
        "close": "1,650",
        "change": "+2.93%",
        "turnover": "12.9億円"
      },
      "4755": {
        "close": "745.0",
        "change": "-13.77%",
        "turnover": "522.2億円"
      },
      "4971": {
        "close": "7,690",
        "change": "-14.37%",
        "turnover": "107.2億円"
      },
      "5803": {
        "close": "5,800",
        "change": "+3.94%",
        "turnover": "4,047.8億円"
      },
      "6138": {
        "close": "1,972",
        "change": "+25.45%",
        "turnover": "4.7億円"
      },
      "6141": {
        "close": "3,661.0",
        "change": "-0.35%",
        "turnover": "40.5億円"
      },
      "6265": {
        "close": "3,500",
        "change": "+5.26%",
        "turnover": "0.2億円"
      },
      "6522": {
        "close": "1,794",
        "change": "+0.90%",
        "turnover": "12.4億円"
      },
      "6616": {
        "close": "2,040",
        "change": "+0.20%",
        "turnover": "2.3億円"
      },
      "6862": {
        "close": "2,948",
        "change": "+20.42%",
        "turnover": "1.0億円"
      },
      "6871": {
        "close": "13,950",
        "change": "+0.43%",
        "turnover": "240.1億円"
      },
      "6969": {
        "close": "959",
        "change": "-23.83%",
        "turnover": "2.8億円"
      },
      "6976": {
        "close": "10,265",
        "change": "+7.51%",
        "turnover": "2,942.1億円"
      },
      "7911": {
        "close": "4,918",
        "change": "+2.12%",
        "turnover": "93.2億円"
      },
      "8132": {
        "close": "7,180",
        "change": "+15.81%",
        "turnover": "4.7億円"
      },
      "8136": {
        "close": "1,191.0",
        "change": "-18.12%",
        "turnover": "1,070.3億円"
      },
      "543A": {
        "close": "271",
        "change": "-1.45%",
        "turnover": "47.6億円"
      },
      "421A": {
        "close": "3,455",
        "change": "+0.88%",
        "turnover": "6.5億円"
      },
      "285A": {
        "close": "49,870",
        "change": "+3.87%",
        "turnover": "19,253.5億円"
      }
    },
    "plans": {
      "note": "【8/13 7:00 朝更新】前提としていた米7月CPIは4項目すべて予想通りで波乱なく通過し、SOX指数が+2.49%と大幅高、日経225先物は現物比1,000円超の上サヤ(CME 68,590円/大証ナイト68,550円)となった。夕方時点で「CPIが上振れたら買い方向のスコアは下方に読み替える」としていた条件は外れ、地合いは買い方向に傾いた状態で寄り付きを迎える。ただし夕方のプランで重視した「ギャップが一桁%にとどまる銘柄を優先する」という選定軸は、指数そのものが1.5%飛ぶことで前提が変わっている。指数の押し上げぶんが個別のギャップに上乗せされるため、寄り成りの飛びつきが不利になる度合いはむしろ強まったとみて、買い2本はいずれも「寄り後に寄り値を維持できるか確認してから」という入り方の目安を据え置いた。夜間PTSの水準も夕方から動いており、買い方向の2本は上振れ(6871: +4.73%→+6.67%、7911: +6.96%→+11.22%)、売り方向は分かれた(6141: -4.07%→-4.94%、4419: -18.18%→-14.79%と戻し)。スコアは以下のとおり調整した。6871日本マイクロニクスは半導体セクターの追い風とSOX大幅高でテーマ整合が強まったため71→73へ小幅引き上げ。7911TOPPANはPTSが二桁%ギャップに膨らみ、当初の「一桁%ギャップだから寄り天になりにくい」という前提が崩れたため61→58へ引き下げ。6141DMG森精機は8/12 23:00のTDnet開示で発行価格が3,349円(ディスカウント率8.52%)に確定し、根拠の一つだった「発行価格の決定日が8/13にかかり値決め絡みの売りが出やすい」という前提が消えたこと、加えて指数が1.5%上昇して寄る地合いは売り方向に逆風であることから54→47へ引き下げ。4419FinatextはPTSの下げ幅が-18%台から-15%弱へ縮小し、地合いの強さが新興グロース株の自律反発を後押ししうるため47→44へ引き下げ。6862ミナトHDは新情報がなく24のまま据え置き(PTS 3,448円も変化なし、出来高5,100株と薄い)。米国ではシスコが通期見通し大幅上振れでも利益率を嫌気され時間外-4.09%と売られており、「好決算でも寄り高後に失速する」形は8/13の東京市場でも起こりうる点は全プラン共通のリスクとして意識したい。／以下は8/12夕方時点の見方: 8/12(水)はTOPIXが史上最高値を更新し、日経平均も高値引けに近い形で続伸した。8/10のような値がさ半導体一辺倒ではなく、非鉄・銀行・鉱業まで物色が広がっており、地合いそのものは買い方向に傾いている。ただし翌8/13の寄り付きは、8/12夜21:30の米7月CPIを通過した後になる。この結果が出るまで指数の方向は決められないため、以下のプランはいずれも「個別の材料が地合いに勝つかどうか」という前提で見ており、CPIが大きく上振れて米株が急落した場合は買い方向のスコアはすべて下方に読み替える必要がある。本日の答え合わせから得た教訓を2点、銘柄選定に反映した。第一に、8/12は買い方向2本がどちらも大幅ギャップアップで寄った直後に9:30まで押し込まれ(-5.40%・-4.45%)、寄り成りの飛びつきが最も損な形になった。PTSの気配が二桁%飛んでいる銘柄はプランの上位に置かず、ギャップが一桁%にとどまる銘柄を優先している。第二に、ミナトHDが終日寄らずのストップ高比例配分で出来高34,100株しか成立せず、参加そのものができなかった。当日売買代金が10億円台の銘柄は材料がどれだけ強くても寄りで値がつかないリスクが高いため、今回は上位2本を売買代金90億円超の銘柄で固めている。買い方向は通期予想を初開示して経常87%増・3期連続最高益とした日本マイクロニクス(売買代金240億円)と、1Q進捗27.5%と5年平均を大きく上回ったTOPPANホールディングス(同93億円)の2本。売り方向は希薄化10.5%の公募増資を発表したDMG森精機と、1Q経常22%減・進捗5.1%でPTSが-18%まで売られたFinatextホールディングスの2本。加えて、本日寄らずのストップ高で終わりPTSがさらに+17%まで買われているミナトHDを、当日売買代金1.0億円という流動性から見送り候補として挙げている。流動性ルール(当日売買代金10億円以上)により、経常25%上方修正＋30円増配のコンバム(0.2億円)、1Q経常17倍のトレックス・セミコンダクター(2.3億円)、通期経常14%上方修正のムービン・ストラテジック・キャリア(6.5億円)、S高比例配分のシンデン・ハイテックス(0.5億円)・Cominix(0.3億円)、上昇率1位のダイジェット工業(4.7億円)、35年ぶり高値圏のサンテック(8.4億円)はいずれもプラン化していない。",
      "items": [
        {
          "rank": 1,
          "code": "6871",
          "name": "日本マイクロニクス",
          "side": "buy",
          "stance": "未開示だった通期予想を経常87%増で初開示・3期連続最高益、配当は未定から178円へ。売買代金240億円で流動性は最厚",
          "confidence": "高",
          "confidenceScore": 73,
          "basis": "決算(26年12月期上期の連結経常利益が前年同期比2.2倍の162億円で従来予想127億円を28.0%上回って着地、未開示だった通期を経常320億円・前期比87.1%増/営業314億円・同89.8%増/売上1,038億円・同47.9%増で初開示し3期連続最高益、2Q単体の売上営業利益率が24.8%→35.1%へ急上昇、未定だった期末一括配当を178円・前期95円に設定) × PTS 14,610円(17:55時点、当日終値13,950円比+4.73%)とギャップが一桁%にとどまる × 当日売買代金240.1億円で流動性ルール(1位は30億円以上)を大きく満たす × SNSでも複数アカウントがサプライズ決算として言及 × 8/12の東京市場でAI・半導体関連(キオクシアHD+3.87%、フジクラ+3.94%高値引け、太陽誘電+7.51%)に資金が入り続けているテーマ整合",
          "scenario": "8/12の15:30に上期決算と通期予想を開示した。26年12月期上期(1-6月)の連結経常利益は前年同期比2.2倍の162億円で、従来予想127億円を28.0%上回って着地している。これまで非開示だった通期予想を新たに提示し、経常320億円(前期比87.1%増)、営業利益314億円(同89.8%増)、売上高1,038億円(同47.9%増)と3期連続最高益の見通しとした。未定としていた期末一括配当も178円(前期95円)に設定している。生成AI関連のメモリ半導体向けプローブカードの増産が牽引しており、4-6月期単体の売上営業利益率は24.8%から35.1%へ急上昇した。当日の株価は決算前に13,950円(+0.43%)とほぼ横ばいで引けており、材料は株価に入っていない。夜間PTSは14,610円(+4.73%)。ギャップが一桁%にとどまる点は、本日ギャップ+14.94%で寄って寄り天になったスクウェア・エニックスHDと対照的で、8/7のテルモ(PTS+4.09%→寄り+5.35%→大引け+3.02%)に近い型を想定している。当日売買代金240.1億円は今回のプラン中で最も厚く、寄りで値がつかないリスクは小さい。【8/13 7:00 朝更新】夜間PTSは23:57時点で14,880円(終値比+6.67%)と夕方の14,610円(+4.73%)からさらに上昇した。米国では8/12にSOX指数が+2.49%と大幅高になり、同社と工程が近いアプライド・マテリアルズが+4.29%、マイクロンが+4.92%と半導体は全面高で、テーマの追い風は夕方時点より明確に強まっている。株探も8/13 7:01配信の「本日注目すべき【好決算】銘柄」で同社を筆頭に取り上げており、朝の注目度は高い。一方で日経225先物が現物比1,000円超の上サヤにあるため、指数の押し上げぶんが個別のギャップに上乗せされる点は割り引いて見たい。",
          "entry": "朝のPTS水準どおりなら+6〜7%前後のギャップアップになる。指数自体が1.5%飛んで寄る想定のため、そのぶんを差し引いた個別の強さが出ているかを見たい。寄り成りで飛びつく形は取らず、寄り付き後に寄り値を割らずに高値を切り上げるか、前場の押し目で寄り値近辺を維持する形を確認してからが目安。8/12夜の米CPIを通過した後の寄り付きになるため、指数が素直に上を向いているかを先に確認したい。",
          "invalidation": "寄り値を明確に割り込んで前日終値13,950円方向へ戻し始めたら、通期予想の初開示が寄り付きで消化された形としてシナリオは無効。キオクシアHD・フジクラなど半導体・AI主力が同時に売られる展開になった場合も前提が崩れる。",
          "risk": "SNS上では7-9月期が大幅減速するとの見方も出ており(@SHINNISA202401)、通期320億円から上期162億円を差し引いた下期158億円は上期とほぼ同水準にとどまる計算のため、上期の勢いがそのまま続く前提の買いは危うい。信用倍率13.82倍と需給面の重さを指摘する投稿もある。【8/13 7:00 朝更新】米CPI上振れによる急落リスクは、4項目すべて予想通りの着地で解消した。代わって意識すべきは寄り天リスクで、米国では引け後のシスコが通期見通し大幅上振れでも利益率を嫌気され時間外-4.09%と売られている。指数が1,000円超のギャップアップで寄る日は、好材料が寄り付きで一気に消化されて以降は戻り待ちの売りに押される形が出やすい。8/13は引け後に米アプライド・マテリアルズの決算を控えており、半導体装置・テスト関連は結果待ちで上値を追いにくい時間帯が生じる可能性もある。株価が1万円超の値がさで1単元あたりの必要資金が大きく、値動きも荒くなりやすい。",
          "sources": [
            {
              "label": "株探 決算速報(6871)",
              "url": "https://kabutan.jp/stock/news?code=6871&b=k202608120115"
            },
            {
              "label": "株探 材料(6871)",
              "url": "https://kabutan.jp/stock/news?code=6871&b=n202608121087"
            },
            {
              "label": "株探 6871個別ページ(PTS気配)",
              "url": "https://kabutan.jp/stock/?code=6871"
            }
          ]
        },
        {
          "rank": 2,
          "code": "7911",
          "name": "TOPPANホールディングス",
          "side": "buy",
          "stance": "1Q経常53%増・進捗率27.5%(5年平均20.0%)。時価総額・板ともに最上位クラスで寄りの値つきに優れる",
          "confidence": "中",
          "confidenceScore": 58,
          "basis": "決算(27年3月期1Qの連結経常利益が前年同期比53.1%増の229億円、通期計画835億円に対する進捗率27.5%＝5年平均20.0%を上回る、売上高4,573億円・前年同期比15.0%増、営業利益200億円・同47.9%増、売上営業利益率3.4%→4.4%) × PTS 5,260円(17:39時点、当日終値4,918円比+6.96%) × 当日売買代金93.2億円で流動性ルール(2位は30億円以上)を満たす × 当日も+2.12%と決算期待でやや買われた程度で織り込みは限定的 × TOPIX史上最高値更新でバリュー・内需大型株に資金が分散している地合いと整合",
          "scenario": "8/12の15:30に1Q決算を開示した。27年3月期1Q(4-6月)の連結経常利益は前年同期比53.1%増の229億円で、通期計画835億円に対する進捗率は27.5%と5年平均の20.0%を上回っている。売上高は4,573億円(前年同期比15.0%増)、営業利益200億円(同47.9%増)で、前期に買収した米州の軟包装事業の寄与とアジア需要が効いた生活・産業事業が牽引した。売上営業利益率も3.4%から4.4%へ改善している。ただし通期計画の増額修正は現時点で発表されていない。当日の終値は4,918円(+2.12%)で、夜間PTSは5,260円(+6.96%)。本日TOPIXが史上最高値を更新し、8/10の値がさハイテク偏重から非鉄・銀行を含む幅広い銘柄へ物色が広がっている流れは、この規模の内需系大型株にとって追い風になる。時価総額と板の厚さは今回のプラン中で最上位クラスで、寄り付きで値がつかないリスクはほぼない。【8/13 7:00 朝更新】夜間PTSは23:57時点で5,470円(終値比+11.22%)まで買われ、PTS夜間値上がり率12位に入った。夕方の+6.96%から二桁%へ膨らんだことで、このプランを2位に置いた根拠の一つだった「ギャップが一桁%にとどまるので寄り天になりにくい」という前提は崩れている。日経225先物も現物比1,000円超の上サヤで、指数の押し上げぶんがさらに上乗せされる形になる。決算の中身(1Q経常53%増・進捗率27.5%)は変わらないが、寄り付きでどこまで織り込まれるかの読みが難しくなったためスコアを61から58へ引き下げた。株探の8/13 7:01配信「本日注目すべき【好決算】銘柄」には同社も掲載されている。決算の内訳も判明しており、生活・産業事業のパッケージ・建装材が海外販売好調で牽引、エレクトロニクス事業はテクセンドフォトマスクの持分法適用会社移行で大幅減収ながら高密度半導体パッケージ基板(FC-BGA)の伸長で増益を確保した形。",
          "entry": "朝のPTS水準どおりなら+11%前後のギャップアップになり、大型株としては異例の飛び方になる。寄り成りは取らず、寄り付き後に寄り値を維持できるか、前場の押し目で寄り値近辺に踏みとどまる形を確認してからが目安。大型株のぶんギャップの剥落も緩やかになりやすい。",
          "invalidation": "寄り値を明確に割り込んで前日終値4,918円方向へ戻し始めたら、進捗率の良さが寄り付きで織り込まれた形としてシナリオは無効。",
          "risk": "会社側は通期計画835億円を据え置いており、上方修正が出たわけではない点で材料の強さは一段落ちる。進捗率27.5%は5年平均を上回るとはいえ絶対値としては通期の3割弱で、下期の不透明感を打ち消すほどではない。8/12の東京市場ではサンリオが営業益過去最高でも市場予想比の下振れで-18.12%、メックが2度目の上方修正でも織り込み済みとして-14.37%まで売られており、決算の絶対値ではなく市場予想との比較で判断される地合いが続いている。【8/13 7:00 朝更新】米CPIによる指数急落リスクは解消した一方、PTSが+11%まで膨らんだことで「大型株のぶんギャップの剥落も緩やか」という当初の想定は当てにしにくくなった。時価総額の大きい銘柄が二桁%のギャップアップで寄った場合、買い遅れた資金が入るより先に、決算を跨いで持っていた側の利益確定が出やすい。米国でもシスコが好決算・見通し上振れでありながら利益率を嫌気されて時間外-4.09%と売られており、寄り高後の失速は警戒しておきたい。",
          "sources": [
            {
              "label": "株探 決算速報(7911)",
              "url": "https://kabutan.jp/stock/news?code=7911&b=k202608120091"
            },
            {
              "label": "株探 材料(7911)",
              "url": "https://kabutan.jp/stock/news?code=7911&b=n202608121099"
            },
            {
              "label": "株探 7911個別ページ(PTS気配)",
              "url": "https://kabutan.jp/stock/?code=7911"
            }
          ]
        },
        {
          "rank": 3,
          "code": "6141",
          "name": "DMG森精機",
          "side": "sell",
          "stance": "海外向け公募増資1,500万株で発行済株式数が約10.5%増加。発行価格の決定日が8/13にかかる可能性",
          "confidence": "中",
          "confidenceScore": 47,
          "basis": "IR(8/12の取引終了後に海外向け公募増資1,500万株を発表、手取り概算482億円、発行済株式総数が約10.5%増加する希薄化、発行価格は8/12〜13のいずれかの日に決定) × PTS 3,512.2円(17:53時点、当日終値3,661円比-4.07%) × 当日売買代金40.5億円で売りプランとして十分な流動性 × 希薄化は決算のような解釈の幅がなく方向が読みやすいイベント",
          "scenario": "8/12の取引終了後に、新株1,500万株の海外向け公募発行を発表した。手取り概算482億円は国内外の設備投資資金とM&A待機資金に充当する方針で、発行価格は8月12〜13日のいずれかの日に決定される。発行済株式総数が約10.5%増える希薄化がネガティブ視されており、夜間PTSは3,512.2円(-4.07%)。当日の株価は3,661円(-0.35%)とほぼ横ばいで、増資は完全に材料未消化の状態にある。公募増資は決算のように内容の解釈で評価が分かれる材料ではなく、希薄化率という数字がそのまま需給の重しになる点で方向が読みやすい。加えて発行価格の決定日が8/13にかかる可能性があり、値決めを意識した売りが日中に出やすい構図でもある。当日売買代金40.5億円は売りプランとして十分な厚みがある。【8/13 7:00 朝更新・重要】8/12 23:00にTDnetで「海外募集による新株式の発行条件等の決定に関するお知らせ」が開示され、発行条件が確定した。発行価格は1株3,349円、ディスカウント率8.52%(算定基準日8/12・基準価格3,661円)、発行価格総額502億3,500万円、払込金額は1株3,202.56円。発行済株式総数は142,325,934株から157,325,934株へ増える。手取概算477億円の使途は長岡工場の設備投資150億円、ポーランド工場の鋳物内製化140億円、シカゴのR&D・ソリューションセンタ60億円、キーコンポーネント内製化27億円、M&A待機資金100億円と具体的に示された。この開示により、夕方に挙げた根拠のうち「発行価格の決定日が8/13にかかる可能性があり値決めを意識した売りが日中に出やすい」という前提は消えている。さらに指数が現物比1,000円超のギャップアップで寄る地合いは売り方向には逆風で、工作機械は設備投資テーマとして買われる側にも回りうる。この2点を踏まえスコアを54から47へ引き下げた。なお発行価格3,349円は夜間PTSの3,480円より下にあり、需給上の下値メドとして意識されうる水準になる。",
          "entry": "-5%前後のギャップダウンが前提のため寄り成りの売りは取らない形が基本。寄り付き後に一度戻りを入れて寄り値を上抜けられずに失速する形を確認してからの戻り売りが目安。本日のサンリオのように寄り後も下値を切り下げ続ける形になれば、寄り値割れが継続の目安になる。",
          "invalidation": "寄り値を明確に上抜けて上昇に転じた場合は、482億円の使途(設備投資・M&A)が前向きに評価された形として売りシナリオは無効。【8/13 7:00 朝更新】発行価格は8/12 23:00の開示で3,349円に確定済みのため、値決め絡みの売り圧力という前提は既に消えている。加えて発行価格3,349円まで下げた水準では、増資を引き受ける側との価格差がなくなり下値が固くなる可能性があるため、そこから先を追う形は取らない。",
          "risk": "売り方向は8/5以降「寄り付きで売れない・売っても日中に戻される」形が繰り返し出ており、本日のサンリオでようやく4営業日ぶりに機能したばかりで、勝ちパターンが定着したとは言えない。増資による希薄化は事前にある程度織り込まれている場合があり、-4%程度のギャップで消化が終わる可能性もある。工作機械は本日の東京市場で買われた資源・設備投資関連のテーマに含まれ、地合いが強ければ増資を吸収して切り返す展開もありうる。PTSの出来高は確認できておらず、-4.94%という気配の信頼度は高くない。【8/13 7:00 朝更新】米CPIが波乱なく通過して日経225先物が現物比1,000円超の上サヤになったことは、この売りプランにとって最も大きな逆風である。指数が1.5%上昇して寄る日は、希薄化の織り込みが薄い水準で下げ止まって切り返す形が起こりやすい。加えて発行価格が3,349円に確定したことで下値のメドが明示された点も、下げ幅を限定する方向に働きうる。",
          "sources": [
            {
              "label": "株探 材料(6141)",
              "url": "https://kabutan.jp/news/marketnews/?b=n202608121188"
            },
            {
              "label": "株探 6141個別ページ(PTS気配)",
              "url": "https://kabutan.jp/stock/?code=6141"
            },
            {
              "label": "【朝更新】TDnet 海外募集による新株式の発行条件等の決定に関するお知らせ(8/12 23:00)",
              "url": "https://kabutan.jp/disclosures/pdf/20260812/140120260812518453/"
            }
          ]
        },
        {
          "rank": 4,
          "code": "4419",
          "name": "Finatextホールディングス",
          "side": "sell",
          "stance": "1Q経常22%減・通期進捗率5.1%(前年同期11.5%)。決算前に買われていた反動が出やすい",
          "confidence": "中",
          "confidenceScore": 44,
          "basis": "決算(27年3月期1Qの連結経常利益が前年同期比22.0%減の1.6億円、通期計画33億円に対する進捗率5.1%は前年同期の11.5%も下回る、4-6月期の売上営業利益率が10.6%→6.6%へ大幅低下) × PTS 1,350円(17:50時点、当日終値1,650円比-18.18%、PTS出来高23,400株)で当夜の値下がり率上位 × 当日は決算前に+2.93%と買われて引けており反動が出やすい × 当日売買代金12.9億円で流動性ルール(10億円)は満たすが余裕は小さい",
          "scenario": "8/12の15:30に1Q決算を開示した。27年3月期1Q(4-6月)の連結経常利益は前年同期比22.0%減の1.6億円で、通期計画33億円に対する進捗率は5.1%にとどまり、前年同期の11.5%も下回っている。4-6月期の売上営業利益率も10.6%から6.6%へ大幅に低下した。同時に法人税等調整額(益)の計上に関するお知らせも開示している。当日の株価は決算前に1,650円(+2.93%)と買われて引けており、その分の巻き戻しが出やすい。夜間PTSは1,350円(-18.18%)、PTS出来高23,400株。本日のサンリオは決算前に高値圏まで買われていた反動で-18.12%まで売られ、寄り後もさらに下値を切り下げており、同じ型になりうる構図と見ている。【8/13 7:00 朝更新】夜間PTSは23:58時点で1,406円(終値比-14.79%)と、夕方の1,350円(-18.18%)から下げ幅を約3ポイント縮めた。PTS出来高は102,700株と夜間の値下がり側で最大級の商いを伴っており、夕方の23,400株より水準の信頼度は上がっているが、方向としては買い戻しが入っている形である。加えて米CPIが波乱なく通過して日経225先物が現物比1,000円超の上サヤになったことで、新興グロース株にも資金が向かいやすい地合いになった。この2点はいずれも売りプランには逆風のためスコアを47から44へ引き下げた。8/12 15:30の決算開示以降、新規のIR・アナリスト評価は出ていない。",
          "entry": "朝のPTS水準どおりなら-15%前後のギャップダウンが前提のため、寄り成りの売りは取らない形が基本。寄り付き後に一度戻りを入れて寄り値を上抜けられずに失速する形を確認してからの戻り売りが目安。",
          "invalidation": "寄り値を明確に上抜けて上昇に転じた場合は、1Qの弱さが一時的と読み直された形として売りシナリオは無効。",
          "risk": "当日売買代金12.9億円は流動性ルールの下限に近く、寄り付きで成行が滑るリスクがある。-18%という大幅ギャップダウンは、8/5以降繰り返し起きている自律反発の対象になりやすく、8/7のエムスリー(-19.55%で寄った後に終日戻して大引けが当日高値)と同じ形になる可能性は十分にある。フィンテック系の小型グロース株は四半期ごとの利益のブレが大きく、1Qの進捗率だけで通期の未達を判断するのは早い。【8/13 7:00 朝更新】懸念していた「CPI通過後に新興株へ資金が向かう展開」は現実になりつつあり、日経225先物が1,000円超の上サヤで寄る地合いは売り建てに逆風。PTSの下げ幅が-18%台から-15%弱へ縮小しているのも、寄り付き前の時点で既に買い戻しが入っていることを示す。-15%前後で寄った後にそのまま自律反発に転じる形は十分想定される。",
          "sources": [
            {
              "label": "株探 決算速報(4419)",
              "url": "https://kabutan.jp/stock/news?code=4419&b=k202608120119"
            },
            {
              "label": "株探 PTSナイトタイム値下がり率",
              "url": "https://kabutan.jp/warning/pts_night_price_decrease"
            }
          ]
        },
        {
          "rank": 5,
          "code": "6862",
          "name": "ミナトホールディングス",
          "side": "avoid",
          "stance": "本日は終日寄らずのストップ高比例配分で出来高34,100株のみ。PTSはさらに+17%だが売買代金1.0億円で参加コストが読めない",
          "confidence": "低",
          "confidenceScore": 24,
          "basis": "本日の値動き(始値・高値・安値・終値すべて2,948円の寄らずストップ高、大引け比例配分で出来高34,100株・売買代金1.01億円しか成立していない) × PTS 3,448円(17:49時点、当日終値2,948円比+16.96%) × 当日売買代金1.0億円は流動性ルール(10億円)を大きく下回る × 8/12のプランで同銘柄を4位に置いた結果、寄り付きから大引けまで一度も参加できず機械判定はflatに終わっている",
          "scenario": "8/10引け後に発表した通期上方修正(売上480億円→810億円、営業利益35億円→100億円、中間配当12円増額の24円)を受け、8/12は買い気配のまま一度も寄らずに大引け比例配分でストップ高2,948円となった。汎用DRAM・NANDの需給逼迫と価格上昇を背景に、確保済み在庫の販売で4-6月期営業利益が前年同期比35倍の47.7億円という中身自体は強い。ただし本日成立したのは34,100株・売買代金1.01億円のみで、実質的に売買が成立していない。夜間PTSは3,448円(+16.96%)とさらに上を見ているが、8/13も特別気配が続けば同じことが繰り返される。材料の強さと売買のしやすさは別物であり、寄りで値がつくかどうかが読めない以上、デイトレのプランとしては見送りが基本と考えている。SNSでは4,000円超を期待する値幅取り狙いの投稿が目立つが、こうした断定的な投稿は思惑・煽りを含みうる点にも留意したい。【8/13 7:00 朝更新】8/12夜〜8/13朝にかけて新規のIR・ニュースはなく、材料は8/10引け後の上方修正のままで変わっていない。夜間PTSも3,448円(+16.96%)で夕方から動いておらず、PTS出来高は5,100株と極めて薄い。上昇幅がちょうど+500円で止まっている点はPTSの値幅制限に当たっている可能性があり、この気配から実勢を読むことはできない。米CPI通過で地合いが強含むぶん、8/13も買い気配のまま値がつかない展開になる可能性はむしろ高まったとみて、スコアは24のまま据え置いた。",
          "entry": "寄り付きでの参加は見送りが基本。仮に見るとしても寄り成りは使わず、寄り前気配で実際に売り注文が出て値がつきそうかを板で確認し、寄ってから板が落ち着いたことを確かめてからに限る。",
          "invalidation": "そもそもエントリーを推奨しないため無効化ラインは設定しない。仮に参加した場合は寄り値割れで即撤退が前提。",
          "risk": "2営業日連続でストップ高比例配分となった場合、翌朝も特別気配で値がつくのに時間がかかり、寄った瞬間が高値になる形が起こりやすい。当日売買代金1.0億円という板の薄さでは、成行が大きく滑るか、そもそも約定しない可能性がある。上方修正の根拠が汎用メモリの価格上昇という市況要因である以上、メモリ価格の頭打ちを示す報道が出れば前提が一気に弱まる。1Q営業益35倍という数字は前年同期の水準が極端に低かったことの裏返しでもあり、絶対額の評価には注意が必要。",
          "sources": [
            {
              "label": "株探 材料(6862)",
              "url": "https://kabutan.jp/stock/news?code=6862&b=n202608120402"
            },
            {
              "label": "株探 6862個別ページ(PTS気配)",
              "url": "https://kabutan.jp/stock/?code=6862"
            },
            {
              "label": "株探 ストップ高一覧",
              "url": "https://kabutan.jp/warning/?mode=3_1"
            }
          ]
        }
      ]
    },
    "sections": [
      {
        "id": "kessan",
        "title": "決算・IR・適時開示",
        "items": [
          {
            "code": "6871",
            "name": "日本マイクロニクス",
            "tag": "通期予想を初開示・大幅増配",
            "direction": "up",
            "headline": "非開示だった26年12月期通期予想を開示し経常87%増の3期連続最高益、配当も83円増配へ。",
            "detail": "8/12 15:30発表。上期(1-6月)の連結経常利益は前年同期比2.2倍の162億円で、従来予想127億円を28.0%上回って着地した。未開示だった通期予想は経常320億円(前期比87.1%増)、営業利益314億円(同89.8%増)、売上1,038億円(同47.9%増)を提示し3期連続最高益見通し。生成AI関連のメモリ半導体向けプローブカード増産が牽引し、2Q単体の売上営業利益率は24.8%→35.1%へ急上昇した。未定だった期末一括配当は178円(前期95円)。夜間PTSは14,610円(17:55時点)で当日終値13,950円比+4.73%。",
            "sources": [
              {
                "label": "株探 決算速報(6871)",
                "url": "https://kabutan.jp/stock/news?code=6871&b=k202608120115"
              },
              {
                "label": "株探 材料(6871)",
                "url": "https://kabutan.jp/stock/news?code=6871&b=n202608121087"
              }
            ]
          },
          {
            "code": "7911",
            "name": "TOPPANホールディングス",
            "tag": "好決算(進捗超過)",
            "direction": "up",
            "headline": "1Q経常が53%増益、通期計画に対する進捗率27.5%と5年平均20.0%を上回る。",
            "detail": "8/12 15:30発表。27年3月期1Q(4-6月)の連結経常利益は前年同期比53.1%増の229億円、通期計画835億円に対する進捗率は27.5%。売上高4,573億円(前年同期比15.0%増)、営業利益200億円(同47.9%増)で、前期買収した米州軟包装事業の寄与とアジア需要が効いた生活・産業事業が牽引した。売上営業利益率は3.4%→4.4%へ改善。通期計画の増額修正は現時点で発表されていない。夜間PTSは5,260円(17:39時点)で当日終値4,918円比+6.96%。",
            "sources": [
              {
                "label": "株探 決算速報(7911)",
                "url": "https://kabutan.jp/stock/news?code=7911&b=k202608120091"
              },
              {
                "label": "株探 材料(7911)",
                "url": "https://kabutan.jp/stock/news?code=7911&b=n202608121099"
              }
            ]
          },
          {
            "code": "6141",
            "name": "DMG森精機",
            "tag": "公募増資(希薄化)",
            "direction": "down",
            "headline": "海外向け公募増資1,500万株を発表、手取り概算482億円で発行済株式数が約10.5%増加。",
            "detail": "8/12の取引終了後に発表。新株1,500万株を海外向けに公募発行し、発行価格は8月12〜13日のいずれかの日に決定する。手取り概算482億円は国内外の設備投資資金とM&A待機資金に充当する方針。発行済株式総数が約10.5%増える希薄化がネガティブ視されている。夜間PTSは3,512.2円(17:53時点)で当日終値3,661円比-4.07%。発行価格決定日が8/13にかかる可能性があり、値決め絡みの需給に注意。",
            "sources": [
              {
                "label": "株探 材料(6141)",
                "url": "https://kabutan.jp/news/marketnews/?b=n202608121188"
              },
              {
                "label": "株探 6141個別ページ",
                "url": "https://kabutan.jp/stock/?code=6141"
              }
            ]
          },
          {
            "code": "4419",
            "name": "Finatextホールディングス",
            "tag": "決算失望",
            "direction": "down",
            "headline": "1Q経常が22%減益、通期計画に対する進捗率5.1%と大きく出遅れ。",
            "detail": "8/12 15:30発表。27年3月期1Q(4-6月)の連結経常利益は前年同期比22.0%減の1.6億円。通期計画33億円に対する進捗率は5.1%にとどまり、前年同期の11.5%も下回った。4-6月期の売上営業利益率は10.6%→6.6%へ大幅低下。同時に法人税等調整額(益)の計上に関するお知らせも開示している。当日は決算前に+2.93%の1,650円で引けていたが、夜間PTSは1,350円(17:50時点)で終値比-18.18%、PTS出来高23,400株と当夜の値下がり率上位。",
            "sources": [
              {
                "label": "株探 決算速報(4419)",
                "url": "https://kabutan.jp/stock/news?code=4419&b=k202608120119"
              },
              {
                "label": "株探 PTSナイトタイム値下がり率",
                "url": "https://kabutan.jp/warning/pts_night_price_decrease"
              }
            ]
          },
          {
            "code": "6522",
            "name": "アスタリスク",
            "tag": "IR(期待先行)",
            "direction": "watch",
            "headline": "米子会社が米国政府調達システムSAM.govへの登録を完了、約126兆円規模の政府調達市場へ足がかり。",
            "detail": "8/12 16:00の適時開示。米国子会社AsReader, Inc.が米国連邦政府の調達システムSAM.govへの登録を完了し、約126兆円規模とされる米政府調達市場への事業展開基盤を構築したと発表した。売上・利益への具体的な数値寄与は開示されておらず、現時点では期待先行の材料である点に注意したい。夜間PTSは2,066円(17:53時点)で当日終値1,794円比+15.16%、PTS出来高107,500株と当夜のPTS値上がり率上位で最多水準。当日売買代金は12.4億円。",
            "sources": [
              {
                "label": "株探 ニュース(6522)",
                "url": "https://kabutan.jp/stock/news?code=6522"
              },
              {
                "label": "株探 PTSナイトタイム値上がり率",
                "url": "https://kabutan.jp/warning/pts_night_price_increase"
              }
            ]
          },
          {
            "code": "543A",
            "name": "ARCHION",
            "tag": "大幅上方修正(反応限定的)",
            "direction": "watch",
            "headline": "通期最終利益を700億円→3,032億円へ4.3倍上方修正、ただしPTSの反応は+4.8%と限定的。",
            "detail": "8/12 15:30にIFRS基準で発表。27年3月期1Q(4-6月)の連結最終利益は前年同期比56倍の2,514億円に急拡大し、通期最終を従来700億円→3,032億円へ4.3倍上方修正した。売上営業利益率は2.3%→43.9%へ急改善しており、利益率の跳ね方から一時的要因が含まれる可能性があるが、内訳は株探記事では確認できず不明。当日は出来高17,467,100株・売買代金47.6億円と大商いながら終値271円(-1.45%)と軟調で、夜間PTSも281.1円(17:56時点)と終値比+3.73%にとどまる。修正幅の大きさに対して市場の反応が鈍い点は、内容の中身を精査してから判断したい。",
            "sources": [
              {
                "label": "株探 決算速報(543A)",
                "url": "https://kabutan.jp/stock/news?code=543A&b=k202608120149"
              },
              {
                "label": "株探 543A個別ページ",
                "url": "https://kabutan.jp/stock/?code=543A"
              }
            ]
          },
          {
            "code": "4259",
            "name": "エクサウィザーズ",
            "tag": "材料出尽くし",
            "direction": "down",
            "headline": "1Q経常は21%増益も、提携期待で買われた日中の上昇分をPTSで吐き出す。",
            "detail": "8/12 15:30発表。27年3月期1Q(4-6月)の連結経常利益は前年同期比20.9%増の1.6億円と増益だが、売上営業利益率は5.9%→5.8%とほぼ横ばい。当日は同日9:00開示のテクノプロHDとのAX人材育成に向けた戦略的提携(基本合意)を材料に一時+4.2%の875円まで買われたが、出来高2,084,100株・売買代金17.7億円をこなして終値842円(+0.24%)と伸び悩んだ。夜間PTSは770円(17:48時点)で終値比-8.55%、PTS出来高25,900株と売り優勢。",
            "sources": [
              {
                "label": "株探 決算速報(4259)",
                "url": "https://kabutan.jp/stock/news?code=4259&b=k202608120129"
              },
              {
                "label": "株探 PTSナイトタイム値下がり率",
                "url": "https://kabutan.jp/warning/pts_night_price_decrease"
              }
            ]
          },
          {
            "code": "2489",
            "name": "アドウェイズ",
            "tag": "上方修正・増配・優待拡充",
            "direction": "up",
            "headline": "引け後に通期経常を2.2倍上方修正、期末配当引き上げと株主優待の拡充も同日発表。",
            "detail": "8/12引け後の開示。通期営業益予想は8億円→17.5億円へ引き上げ、期末配当は6.57円→12.06円へ増額し、あわせて株主優待制度の変更・拡充も発表した。当日の株価は始値320円・高値378円・安値313円と荒い値動きの末に終値350円(+7.36%)と既に反応しており、材料の織り込み度合いには幅がある。当日売買代金15.9億円。夜間PTSは346円(17:56時点)で終値比-1.14%とやや売られている点は、日中に先回りで買われた反動と見られる。",
            "sources": [
              {
                "label": "株探 アドウェイズ 今期経常を2.2倍上方修正",
                "url": "https://s.kabutan.jp/news/k202608120031/"
              },
              {
                "label": "株探 2489個別ページ",
                "url": "https://kabutan.jp/stock/?code=2489"
              }
            ]
          },
          {
            "code": "6265",
            "name": "コンバム",
            "tag": "上方修正・大幅増配(低流動性)",
            "direction": "up",
            "headline": "今期経常を25%上方修正、年間配当も50円→80円へ30円増額。ただし当日売買代金0.2億円。",
            "detail": "8/12 15:30発表。26年12月期上期(1-6月)の連結経常利益は前年同期比66.3%増の2.8億円で従来予想1.8億円を超過した。通期経常を3.2億円→4.1億円へ24.6%上方修正し、増益率は0.6%増→25.4%増に拡大。年間配当は従来計画50円→80円へ大幅増額した。ただし会社計画から逆算した下期経常は前年同期比20.0%減の1.2億円と保守的な想定である点は留意したい。夜間PTSは4,019.5円(17:11時点)で当日終値3,500円比+14.84%、PTS出来高600株と薄商い。当日売買代金0.2億円で流動性ルールを満たさずプラン化していない。",
            "sources": [
              {
                "label": "株探 決算速報(6265)",
                "url": "https://kabutan.jp/stock/news?code=6265&b=k202608120103"
              },
              {
                "label": "株探 PTSナイトタイム値上がり率",
                "url": "https://kabutan.jp/warning/pts_night_price_increase"
              }
            ]
          },
          {
            "code": "421A",
            "name": "ムービン・ストラテジック・キャリア",
            "tag": "上方修正(低流動性)",
            "direction": "up",
            "headline": "今期経常を14%上方修正し6期連続最高益予想をさらに上乗せ。当日売買代金6.5億円。",
            "detail": "8/12 16:30発表。26年12月期上期(1-6月)の連結経常利益は前年同期比63.1%増の15.7億円。通期経常を26.7億円→30.3億円(前期17.5億円)へ13.8%上方修正し、増益率は52.1%増→73.1%増に拡大、従来の6期連続最高益予想を上乗せした。会社計画から逆算した下期経常も前年同期比85.3%増の14.6億円と加速する計算。夜間PTSは3,740円(17:55時点)で当日終値3,455円比+8.25%、PTS出来高29,500株。当日売買代金6.5億円で流動性ルールを満たさずプラン化していない。",
            "sources": [
              {
                "label": "株探 決算速報(421A)",
                "url": "https://kabutan.jp/stock/news?code=421A&b=k202608120206"
              },
              {
                "label": "株探 PTSナイトタイム値上がり率",
                "url": "https://kabutan.jp/warning/pts_night_price_increase"
              }
            ]
          }
        ]
      },
      {
        "id": "ugoki",
        "title": "ストップ高・出来高急増",
        "items": [
          {
            "code": "6976",
            "name": "太陽誘電",
            "tag": "出来高急増・売買代金上位",
            "direction": "up",
            "headline": "米ファンドの16%超保有が判明し、売買代金2,942億円を伴って+7.51%の高値引け。",
            "detail": "終値10,265円、前日比+717円(+7.51%)。米Situational Awareness LPによる大量保有・変更報告書が8/12だけで8本相次いで提出され、16%超の保有が判明したことを手掛かりに買いが集まった。出来高29,942,800株・売買代金2,942億円と全市場でも突出した規模で、約定回数117,900回と活況ランキング3位。始値9,548円から一貫して買われ高値引けとなっている。電子部品・AIデータセンター関連の物色が続くなかでの需給要因であり、報告書の保有目的の確認が8/13以降の焦点。夜間PTSは10,399円(17:55時点)で終値比+1.31%。",
            "sources": [
              {
                "label": "株探 材料(6976)",
                "url": "https://kabutan.jp/stock/news?code=6976&b=n202608120951"
              },
              {
                "label": "株探 活況ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_9"
              }
            ]
          },
          {
            "code": "6862",
            "name": "ミナトホールディングス",
            "tag": "ストップ高(比例配分)",
            "direction": "watch",
            "headline": "汎用メモリの価格上昇で今期営業益を35億円→100億円へ大幅上方修正、寄らずのストップ高。",
            "detail": "8/10引け後に発表した27年3月期1Qと通期上方修正が材料。売上高480億円→810億円(前期比2.2倍)、営業利益35億円→100億円(同2.4倍)と減益予想から一転して過去最高益見通しになり、中間配当も12円増額の24円(年42円)へ。汎用DRAM・NANDの需給逼迫と価格上昇を背景に、確保済み在庫の販売で4-6月期営業利益は前年同期比35倍の47億7,100万円。株価は始値・高値・安値・終値すべて2,948円(15:30)の寄らずストップ高＝大引け比例配分で、出来高はわずか34,100株・売買代金1.01億円しか成立していない。夜間PTSは3,448円(17:49時点)で終値比+16.96%と、8/13も寄り付きが遅れる可能性が高い。",
            "sources": [
              {
                "label": "株探 材料(6862)",
                "url": "https://kabutan.jp/stock/news?code=6862&b=n202608120402"
              },
              {
                "label": "株探 ストップ高一覧",
                "url": "https://kabutan.jp/warning/?mode=3_1"
              }
            ]
          },
          {
            "code": "3131",
            "name": "シンデン・ハイテックス",
            "tag": "ストップ高(比例配分)",
            "direction": "watch",
            "headline": "今期経常を2.5倍に上方修正し4期ぶり最高益、配当も100円増額で連日のストップ高。",
            "detail": "8/10引け後の大幅上方修正と大型増配を受け、8/12は買い気配のまま一度も寄らずに終了した。始値・高値・安値・終値すべて6,160円(15:30)、前日比+1,000円(+19.38%)のストップ高比例配分で、出来高は7,500株・売買代金0.5億円にとどまる。半導体商社としてメモリ市況改善の恩恵を受ける銘柄と受け止められ、株探の個人投資家の買い予想数上昇でも5位に浮上した。夜間PTSは6,752円(17:55時点)で終値比+9.61%。当日売買代金0.5億円と板が極めて薄く、翌朝の寄り付き値幅には注意したい。",
            "sources": [
              {
                "label": "株探 3131個別ページ",
                "url": "https://kabutan.jp/stock/?code=3131"
              },
              {
                "label": "株探 ストップ高一覧",
                "url": "https://kabutan.jp/warning/?mode=3_1"
              }
            ]
          },
          {
            "code": "6138",
            "name": "ダイジェット工業",
            "tag": "ストップ高(上昇率1位)",
            "direction": "up",
            "headline": "値上げ効果で今期経常を一転46%増益へ上方修正、配当も35円増額し当日の上昇率トップ。",
            "detail": "終値1,972円、前日比+400円(+25.45%)でこの日の上昇率1位かつストップ高引け。8/7引け後の上方修正(今期経常を一転46%増益、配当35円増額)を受けた買いが8/10に続き8/12も継続した。9:24に1,906円で寄り付き、安値1,807円をつけた後9:43にストップ高1,972円をつけて引けまで維持している。出来高245,300株・売買代金4.7億円と、比例配分組と違って日中に実際に売買が成立している点が特徴。PER6.9倍・PBR0.58倍・時価総額59億円の低位小型株で、夜間PTSは1,945円(17:46時点)と終値をやや下回る。",
            "sources": [
              {
                "label": "株探 材料(6138)",
                "url": "https://kabutan.jp/stock/news?code=6138&b=n202608100177"
              },
              {
                "label": "株探 上昇率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_1"
              }
            ]
          },
          {
            "code": "3173",
            "name": "Cominix",
            "tag": "ストップ高(比例配分)",
            "direction": "watch",
            "headline": "切削工具の価格改定に伴う駆け込み需要で今期業績・配当を増額、寄らずのストップ高。",
            "detail": "8/10引け後に27年3月期1Q決算とあわせ通期の業績・配当予想を上方修正した。売上高450億円(前期比9.5%増)、最終利益11億円(同56.5%増)へ引き上げ、年間配当も10円増額の50円(15円増配)としている。4-6月期は切削工具事業で主要メーカーの価格改定に伴う駆け込み需要が発生し、売上高120億2,800万円(前年同期比30.3%増)、最終利益4億4,100万円(同15倍)。株価は始値・高値・安値・終値すべて1,559円(15:30)の寄らずストップ高＝大引け比例配分で、出来高20,600株・売買代金0.3億円。駆け込み需要は一過性の性格が強い点には留意したい。",
            "sources": [
              {
                "label": "株探 材料(3173)",
                "url": "https://kabutan.jp/stock/news?code=3173&b=n202608120346"
              },
              {
                "label": "株探 3173個別ページ",
                "url": "https://kabutan.jp/stock/?code=3173"
              }
            ]
          },
          {
            "code": "1960",
            "name": "サンテック",
            "tag": "急騰・35年ぶり高値圏",
            "direction": "up",
            "headline": "1Q営業利益が前年同期比3.5倍、AIデータセンター・半導体工場案件で1991年以来の高値圏に。",
            "detail": "終値1,634円、前日比+183円(+12.61%)。8/10引け後に発表した27年3月期1Qの営業利益が前年同期比3.5倍の9億5,800万円、上期計画に対する進捗率96%に達したことが買い材料。独立系電気工事大手でデータセンター・半導体工場案件に傾注しており、2月10日の年初来高値1,674円を大きく上回り一時1,751円のストップ高まで買われ、1991年以来約35年ぶりの高値圏に突入した。ただし高値1,751円(10:20)から終値1,634円まで押し戻された長い上ヒゲで、出来高491,800株・売買代金8.4億円。翌日は高値掴みの整理が入るかどうかが焦点。",
            "sources": [
              {
                "label": "株探 材料(1960)",
                "url": "https://kabutan.jp/stock/news?code=1960&b=n202608120450"
              },
              {
                "label": "株探 1960個別ページ",
                "url": "https://kabutan.jp/stock/?code=1960"
              }
            ]
          },
          {
            "code": "8132",
            "name": "シナネンホールディングス",
            "tag": "急騰・自社株買い",
            "direction": "up",
            "headline": "4-6月期最終益2.5倍に加え自社株取得・消却を発表し、一時ストップ高。",
            "detail": "終値7,180円、前日比+980円(+15.81%)。8/10引け後発表の27年3月期1Qは売上高が前年同期比14.6%増の723億8,100万円、最終利益が同2.5倍の12億7,300万円。あわせて発行済株式総数の0.92%にあたる10万株・5億円を上限とする自社株買い(取得期間8月12日〜来年1月31日)と、8月31日の6万7,700株消却を発表した。6,460円で寄り付いた後14:44にストップ高7,200円をつけ、終値はわずかに届かず7,180円。出来高66,600株・売買代金4.7億円と流動性は限られる。",
            "sources": [
              {
                "label": "株探 材料(8132)",
                "url": "https://kabutan.jp/stock/news?code=8132&b=n202608120406"
              },
              {
                "label": "株探 8132個別ページ",
                "url": "https://kabutan.jp/stock/?code=8132"
              }
            ]
          },
          {
            "code": "8136",
            "name": "サンリオ",
            "tag": "急落(出来高急増)",
            "direction": "down",
            "headline": "1Q営業益11.1%増も市場予想を小幅下回り、決算出尽くしで-18.12%の急落。",
            "detail": "終値1,191.0円、前日比-263.5円(-18.12%)。8/10引け後発表の27年3月期1Qは売上高520億3,500万円(前年同期比20.7%増)、営業利益224億3,500万円(同11.1%増)と増収増益だったが、市場予想232〜234億円をわずかに下回ったとされ、通期計画895億円も据え置かれた。決算発表に向けて株価が高値圏まで騰勢を強めていた反動で利益確定売りが殺到した形。始値1,244.5円・高値1,247.5円(9:20)から安値1,163.0円(10:19)まで下げ、戻し切らずに終値1,191円。出来高89,543,900株・売買代金1,070億円と極端に膨らみ、下落率ランキング2位。夜間PTSは1,194円(17:56時点)で終値比+0.25%とほぼ横ばい。",
            "sources": [
              {
                "label": "株探 材料(8136)",
                "url": "https://kabutan.jp/stock/news?code=8136&b=n202608120496"
              },
              {
                "label": "株探 下落率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              }
            ]
          },
          {
            "code": "4755",
            "name": "楽天グループ",
            "tag": "急落(安値引け)",
            "direction": "down",
            "headline": "上期は営業黒字に浮上も物流減損で最終赤字継続、コンセンサス下振れで-13.77%。",
            "detail": "終値745.0円、前日比-119.0円(-13.77%)。8/10引け後発表の上期(1〜6月)は売上高1兆3,090億円(前年同期比12.9%増)、営業損益504億4,000万円の黒字(前年同期66億1,000万円の赤字)に浮上したものの、固定資産の減損計上により最終損益は109億4,100万円の赤字となった。4-6月期営業利益200億円は市場予想を140億円程度下回ったとされる。849.0円で寄り付いた後は終始右肩下がりで、安値745.0円がそのまま終値となる安値引け。出来高67,917,500株・売買代金522.2億円。夜間PTSは749.9円(17:56時点)で終値比+0.66%。安値引けは翌日の寄り付きも弱含みやすいパターン。",
            "sources": [
              {
                "label": "株探 材料(4755)",
                "url": "https://kabutan.jp/stock/news?code=4755&b=n202608120532"
              },
              {
                "label": "株探 4755個別ページ",
                "url": "https://kabutan.jp/stock/?code=4755"
              }
            ]
          },
          {
            "code": "4971",
            "name": "メック",
            "tag": "急落(一時ストップ安)",
            "direction": "down",
            "headline": "通期予想を再度上方修正するも織り込み済みで、一時ストップ安まで売られる。",
            "detail": "終値7,690円、前日比-1,290円(-14.37%)。8/10引け後に26年12月期の売上高を245億円→258億円、営業利益を76億円→83億円(前期比44.4%増)へ上方修正したが、1Q決算時に続く2度目の増額で好材料は織り込み済みとされ、材料出尽くし感から売りが先行した。9:21に7,800円で寄り付いた直後、9:23にストップ安7,480円まで売られる場面があり、その後は下げ渋って終値7,690円。出来高1,413,200株・売買代金107.2億円。生成AI向け先端半導体パッケージ基板材料という中期テーマは健在なだけに、8/13は下げ止まりの確認が焦点。夜間PTSは7,725円(17:47時点)で終値比+0.46%。",
            "sources": [
              {
                "label": "株探 材料(4971)",
                "url": "https://kabutan.jp/stock/news?code=4971&b=n202608120834"
              },
              {
                "label": "株探 下落率ランキング",
                "url": "https://kabutan.jp/warning/?mode=2_2"
              }
            ]
          },
          {
            "code": "6969",
            "name": "松尾電機",
            "tag": "ストップ安(安値引け)",
            "direction": "down",
            "headline": "15時発表の1Q決算が経常28%減益で、引け際にストップ安まで急落。",
            "detail": "終値959円、前日比-300円(-23.83%)でこの日の下落率1位。8/12 15:00に発表した27年3月期1Q決算が経常28%減益で着地し、大引け直前に売りが殺到した。始値1,260円・高値1,261円から一気に崩れ、安値959円(ストップ安)がそのまま終値となる安値引け。出来高231,800株・売買代金2.8億円。8月6日には個人投資家の買い予想数上昇1位に挙がるなど個人の買いが積み上がっていた銘柄で、決算直後の急落のため8/13朝も売り気配で始まる可能性がある点に警戒したい。夜間PTSは932円(17:53時点)で終値比-2.82%とさらに下。",
            "sources": [
              {
                "label": "株探 決算速報(6969)",
                "url": "https://kabutan.jp/stock/news?code=6969&b=k202608120033"
              },
              {
                "label": "株探 ストップ安一覧",
                "url": "https://kabutan.jp/warning/?mode=3_2"
              }
            ]
          }
        ]
      },
      {
        "id": "sns",
        "title": "SNS・ブログで話題",
        "items": [
          {
            "code": "6871",
            "name": "日本マイクロニクス",
            "tag": "X話題(強弱割れ)",
            "direction": "up",
            "headline": "引け後決算のサプライズとして拡散する一方、7-9月期の減速を警告する投稿も出ている。",
            "detail": "@irbank と @GoyaKabu が「経常87%増、83円増配」をサプライズ決算として取り上げ、@ifaiai(16:20)は「営業利益155.6億円でコンセンサス比+5.3%、PTS14,589円+4.6%」と具体値を投稿している。@nichi_yo はHBM向けプローブカード好調を挙げつつ信用倍率13.82倍と需給の重さにも触れる。一方 @SHINNISA202401(15:52)は「7-9月期は大幅減速の見通し、PTS上昇への飛びつきは危険」と警告しており、強弱が割れている点に注意したい。いずれも個人投稿で実績の裏付けは取れない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「日本マイクロニクス」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%97%A5%E6%9C%AC%E3%83%9E%E3%82%A4%E3%82%AF%E3%83%AD%E3%83%8B%E3%82%AF%E3%82%B9"
              }
            ]
          },
          {
            "code": "6862",
            "name": "ミナトホールディングス",
            "tag": "X話題(煽り注意)",
            "direction": "watch",
            "headline": "上方修正を材料にした強気投稿が集中し、値幅取り狙いの煽り気味な書き込みも目立つ。",
            "detail": "@zairyoinvest(17:00)が「通期営業利益35億円→100億円、配当30円→42円に増額」、@vard482973(16:55)が「1Q営業益47.7億円、単純PER約3.9倍」と投稿。@kabutie_jp(10:00)は寄らずのS高買い気配だったと報告している。一方で @ginji813hoshi(15:34)の「明日も寄らずで4倍戦、4000円超えを期待」といった値幅取り狙いの煽り気味な投稿も目立ち、需給主導で振れやすい局面。当日売買代金1.0億円という板の薄さを踏まえると、こうした断定的な数値目標は根拠が薄いと見ておきたい。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ミナトホールディングス」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%9F%E3%83%8A%E3%83%88%E3%83%9B%E3%83%BC%E3%83%AB%E3%83%87%E3%82%A3%E3%83%B3%E3%82%B0%E3%82%B9"
              }
            ]
          },
          {
            "code": "3131",
            "name": "シンデン・ハイテックス",
            "tag": "X話題",
            "direction": "up",
            "headline": "経常2.5倍上方修正・配当100円増額を受け連日ストップ高、PTSでも6,160円超に張り付き。",
            "detail": "@zairyoinvest(17:01-17:02)が「連日S高、経常2.5倍上方修正・4期ぶり最高益、配当100円増額、PTSもS高6,160円」と投稿。@RyokuseTakayama(8:38)は「2日連続S高買い気配、SKハイニックス関連の本命格」と位置づけ、@Hunya_Meu は「決算MVP、業績上振れ＋大幅増配で需給が強い」と評価している。ダブルバガー到達を囃す投稿も多く、値幅取り目的の高揚した書き込みが混じるため、株価水準は既に大きく切り上がっている前提で見る必要がある。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「シンデンハイテックス」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%B7%E3%83%B3%E3%83%87%E3%83%B3%E3%83%8F%E3%82%A4%E3%83%86%E3%83%83%E3%82%AF%E3%82%B9"
              }
            ]
          },
          {
            "code": "8136",
            "name": "サンリオ",
            "tag": "X話題(見方割れ)",
            "direction": "watch",
            "headline": "過去最高益でも市場予想に届かず急落し、押し目買い派と戻り売り派で見方が割れている。",
            "detail": "@Junonkdm(12:07)が「決算前に高値圏だったためサプライズ乏しく利確売りが膨らんだ」と分析、@grok(16:48)は「営業利益224億円は過去最高だが予想232-234億円を下回った」と数値で指摘している。@Kentoshihassin は増収増益ながら営業利益率の低下を懸念材料に挙げる一方、@koolsge や @xvIt1bnpef30819 は押し目での再エントリー方針を示しており、見方は割れている。急落翌日は値動きが荒れやすく、リバウンド狙いの投稿も含めて思惑の域を出ない。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「サンリオ 決算」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%B5%E3%83%B3%E3%83%AA%E3%82%AA%20%E6%B1%BA%E7%AE%97"
              }
            ]
          },
          {
            "code": "285A",
            "name": "キオクシアホールディングス",
            "tag": "X話題(過熱警戒)",
            "direction": "watch",
            "headline": "デイトレ勢の売買が最も集中する銘柄だが、急騰後の陰線連続で過熱警戒の声も出ている。",
            "detail": "@NmitoBko_Sto や @nogi07nogi151 など複数のアカウントが翌日の監視銘柄リスト(フジクラ・キオクシア・トヨタ・QDレーザ・村田・太陽誘電)に必ず入れており、@nao_toushi は「7/29から285Aのデイトレで250万利確」と成績を誇示している。一方 @traderyamamoto(12:41)は「陽線は1分だけで以降は陰線連続、需給悪化を先回りしていないか」、@mnaaaxx96 も「急騰後の陰線連続は利確優勢、過熱注意」と警戒を示す。利益自慢の投稿は検証不能で、値動きの荒さから初動の飛び乗りはリスクが高い旨の指摘が同時に出ている。当日は終値49,870円(+3.87%)・売買代金1兆9,253億円。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「キオクシア」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%AD%E3%82%AA%E3%82%AF%E3%82%B7%E3%82%A2"
              }
            ]
          },
          {
            "code": "5803",
            "name": "フジクラ",
            "tag": "X話題",
            "direction": "up",
            "headline": "後場に電線株が一斉高、出来高7,200万株超でデイトレ勢の主戦場に。",
            "detail": "@dou_tatene(14:11)が「後場に電線株が上昇転換、古河電工+5.11%、住友電工+4.97%、フジクラ+2.47%」と報告し、@DBuncyou(16:09)は「出来高7,200万株超の高水準、AI・半導体・電線に買いが広がる」と投稿。@sono_nell や @KABUPARA8 などデイトレ報告でもフジクラでの利確が複数挙がっている。ただし @dou_tatene 自身が「異常な上昇が普通の銘柄で、順調な上昇はむしろ危険」と述べているように、値動きの荒さを前提にした短期売買の対象として語られている点に注意したい。当日は終値5,800円(+3.94%)の高値引け・売買代金4,047.8億円。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「フジクラ 電線」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%83%95%E3%82%B8%E3%82%AF%E3%83%A9%20%E9%9B%BB%E7%B7%9A"
              }
            ]
          },
          {
            "code": "3173",
            "name": "Cominix",
            "tag": "X話題",
            "direction": "watch",
            "headline": "切削工具の値上げ前駆け込み需要でストップ高となり、S高ランキング投稿に名前が挙がる。",
            "detail": "@romanh__koomote が「8/12終値1,559円(+23.83%)ストップ高」と報告し、@kabu_ranking_55(16:42)や @akarabu99 の本日のS高ランキング投稿にも名前が挙がっている。株探によれば1Q連結経常は前年同期比7.6倍の7億円で、主要メーカーの価格改定に伴う駆け込み需要とタングステン高が追い風とされる。ただし駆け込み需要は一過性の性格が強く、X上でも継続性を検証した投稿はほとんど見当たらない。当日売買代金は0.3億円と極めて薄い。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「ストップ高」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E3%82%B9%E3%83%88%E3%83%83%E3%83%97%E9%AB%98"
              }
            ]
          },
          {
            "code": "2489",
            "name": "アドウェイズ",
            "tag": "X話題",
            "direction": "up",
            "headline": "引け後の通期経常2.2倍上方修正がサプライズ決算として取り上げられている。",
            "detail": "@GoyaKabu が「アドウェイズ 経常利益2.2倍上方修正」を日本マイクロニクスと並ぶサプライズ決算として投稿し、@interfaith_band(17:00)も翌日の株価への影響に言及している。通期営業益予想は8億円→17.5億円、期末配当は6.57円→12.06円へ引き上げ、加えて株主優待制度の変更・拡充も同日開示された。ただし当日の株価は既に+7.36%と反応済みで、夜間PTSは346円と終値350円をわずかに下回っており、SNSの盛り上がりほどには気配が伸びていない点に留意したい。",
            "sources": [
              {
                "label": "Yahoo!リアルタイム検索「決算 サプライズ」",
                "url": "https://search.yahoo.co.jp/realtime/search?p=%E6%B1%BA%E7%AE%97%20%E3%82%B5%E3%83%97%E3%83%A9%E3%82%A4%E3%82%BA"
              }
            ]
          }
        ]
      }
    ]
  }
];
