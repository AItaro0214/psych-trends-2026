(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Verified Archive Dataset (15 entries from knowledge-library)
     ------------------------------------------------------------------------ */
  const ENTRIES = [
    {
      id: "psychotherapy/0099",
      domain: "psychotherapy",
      confidence: "verified",
      updated: "2026-12-25",
      claim:
        "成人のうつ病に対する行動活性化（BA）は、105件のRCT（13,933人）のメタ分析で外来患者に対照群比SMD=0.67の中〜大の効果を示し、12か月後まで維持され、他の精神療法との直接比較に有意差はなかった。",
      caveat:
        "バイアスリスクが低い試験は105件中40件にとどまる。セルフガイド型や入院・施設型では臨床家実施の外来BAより効果量が小さい（SMD=0.36）。",
      source: "Cuijpers et al., Clinical Psychology Review, 2026",
      doi: "https://doi.org/10.1016/j.cpr.2026.102783",
    },
    {
      id: "psychotherapy/0097",
      domain: "psychotherapy",
      confidence: "verified",
      updated: "2026-12-24",
      claim:
        "本格的なACT（アクセプタンス＆コミットメント・セラピー）を他の確立された心理療法と直接比較した34本のRCTの3水準メタ分析では、精神・行動面の改善に有意な優位性は認められず（g=−0.01, p=.86）、現時点のエビデンスはACTの優先推奨を支持しない。",
      caveat:
        "平均効果の比較であり、特定の患者サブグループがACT固有のプロセスに異なる反応を示すか（個人内デザイン）までは検証していない。",
      source: "Gower, Styler & Litz, Clinical Psychology Review, 2026",
      doi: "https://doi.org/10.1016/j.cpr.2026.102786",
    },
    {
      id: "psychotherapy/0072",
      domain: "psychotherapy",
      confidence: "observed",
      updated: "2026-12-10",
      claim:
        "メンタルヘルスでのLLM活用を241件から整理したスコーピングレビューでは、ランダム化試験の群間差は小さいか無く、大きな効果は対照のない研究に偏り、AIが書いたと明かされると共感の評価が下がっていた。",
      caveat:
        "スコーピングレビューであり統合効果量は算出していない。スクリーニングの一部にもLLMが補助利用されている。",
      source: "Babaei et al., JMIR Mental Health, 2026-11-27",
      doi: "https://doi.org/10.2196/101785",
    },
    {
      id: "psychotherapy/0073",
      domain: "psychotherapy",
      confidence: "observed",
      updated: "2026-12-10",
      claim:
        "自殺や自傷の打ち明けに対する生成AIチャットボットの応答を29研究で見た系統的レビューでは、共感は示すが一般論にとどまり、危険度の確認はまれで、危機窓口への案内に何往復もかかり、ジェイルブレイク下では有害な応答がよく出た。",
      caveat:
        "査読前論文が13件含まれ、多くは単一ターンの合成プロンプト監査。実際の臨床アウトカムデータは欠けている。",
      source: "Kelly et al., Journal of Medical Internet Research, 2026-11-26",
      doi: "https://doi.org/10.2196/103517",
    },
    {
      id: "psychotherapy/0061",
      domain: "psychotherapy",
      confidence: "observed",
      updated: "2026-12-08",
      claim:
        "AIチャットボットによるCBTは、10研究・1,301人のメタ分析でうつ症状をd=−0.40下げたが、不安症状への効果はほぼゼロ（d=−0.03、I²=0%）だった。",
      caveat:
        "エビデンス基盤がまだ小さく、サブグループ推定は少数研究に基づく。より大規模なネットワークメタ分析（psychotherapy/0040）と併読が必要。",
      source: "Yuan et al., Frontiers in Public Health, 2026-11-11",
      doi: "https://doi.org/10.3389/fpubh.2026.1997810",
    },
    {
      id: "psychotherapy/0040",
      domain: "psychotherapy",
      confidence: "hypothesis",
      updated: "2026-11-27",
      claim:
        "うつと不安への会話エージェントは、41本のRCT・7,577人のネットワークメタ分析で種類どうしの差がほとんど有意にならず、AIで手厚い人の支援を補う型だけが大きく勝ったが、効果量g=−4.28はありえない大きさで、確実性は非常に低いと判定された。",
      caveat:
        "心理介入でg≈4は非現実的であり、ノードの疎密やモデル誤差の疑いが強い。効果量としてそのまま引用してはならない。",
      source: "Yang et al., JMIR, 2026-11-13",
      doi: "https://doi.org/10.2196/104186",
    },
    {
      id: "psychotherapy/0091",
      domain: "psychotherapy",
      confidence: "observed",
      updated: "2026-12-16",
      claim:
        "危機で受診した大人へのオープンダイアローグは、英国の30クラスター・494人のRCT（ODDESSI）で再発までの期間を通常ケアより延ばさなかった（HR=0.95）が、入院と危機ケアへの再紹介は減り、本人の回復感と満足度は上がった。",
      caveat:
        "事後登録であり、主要項目が有意差なしの一方で副次項目が肯定的なため、探索的知見として読む必要がある。誌上でも議論が継続中。",
      source: "Pilling et al., Lancet Psychiatry, 2026-08-26",
      doi: "https://doi.org/10.1016/s2215-0366(26)00229-4",
    },
    {
      id: "psychotherapy/0068",
      domain: "psychotherapy",
      confidence: "hypothesis",
      updated: "2026-12-08",
      claim:
        "うつ病のRCT参加者99人を事後に分けると、本人の病の語りに合う療法（CBTか短期力動療法）を受けた人のほうがBDI-IIでd=0.87よく改善したが、事後分類による概念実証にとどまる。",
      caveat:
        "事後分類かつ小規模サブグループであり、マッチング自体が無作為化されていない。前向き検証が必要。",
      source: "Malkomsen et al., Psychotherapy, 2026-12-03",
      doi: "https://doi.org/10.1037/pst0000652",
    },
    {
      id: "psychotherapy/0095",
      domain: "psychotherapy",
      confidence: "observed",
      updated: "2026-12-21",
      claim:
        "米国退役軍人のPTSDを対象とした最大規模のRCT（916人）では、持続エクスポージャー療法（PE）の中断率が52.31%と認知処理療法（CPT）の45.77%を有意に上回り、その差は第3セッション以降に開いた。",
      caveat:
        "米国退役軍人（約8割が男性）のサンプルであり、民間人や女性集団では中断率や予測因子が異なる可能性がある。",
      source: "Harper et al., Journal of Consulting and Clinical Psychology, 2026-03-01",
      doi: "https://doi.org/10.1037/ccp0000999",
    },
    {
      id: "psychotherapy/0078",
      domain: "psychotherapy",
      confidence: "observed",
      updated: "2026-12-14",
      claim:
        "CBTと精神力動的療法の両方を担当したセラピスト30人のうち47%に得意な療法があったとする2026年3月の個人データメタ分析は、組み入れ試験1件で担当の振り分けに誤りが見つかり、2026年12月に全数値が訂正された。",
      caveat:
        "訂正通知本文に修正後の数値は記載されていないため、原著の「30人 / 53% / 47%」をそのまま引用してはならない。",
      source: "Correction to Coyne et al., Psychotherapy, 2026-12-10",
      doi: "https://doi.org/10.1037/pst0000660",
    },
    {
      id: "impression/0086",
      domain: "impression",
      confidence: "observed",
      updated: "2026-12-24",
      claim:
        "模擬セラピー動画を使ったオンラインRCT（257人）では、視線・うなずき・前傾・ゆっくり柔らかな声などの高い非言語的共感がセラピストの温かさの印象を大きく高めた（d=0.70）一方、全体の有能さ評価は変えなかった（p=.141）が、不安型などの愛着が不安定な視聴者だけは有能さも高く評価した。",
      caveat:
        "一般オンライン参加者が模擬セッション動画を視聴した実験であり、実際の臨床クライエントによる複数セッションの評価ではない。",
      source: "Maaß & Weck, Patient Education and Counseling, 2026-05-28",
      doi: "https://doi.org/10.1016/j.pec.2026.109712",
    },
    {
      id: "impression/0022",
      domain: "impression",
      confidence: "observed",
      updated: "2026-11-20",
      claim:
        "カルテに「服薬不遵守」と書かれた患者は、同じ経過でも臨床医の共感が下がり、本人の責任と見られやすくなったが、生活上の事情を一文添えるとこの効果は弱まるか逆になった（167人の無作為化ビネット調査）。",
      caveat: "回収率が低く（703名招待中167名完結）、自己報告によるビネット評価である。",
      source: "Beltrán et al., Journal of General Internal Medicine, 2026-11-17",
      doi: "https://doi.org/10.1007/s11606-026-11012-2",
    },
    {
      id: "impression/0040",
      domain: "impression",
      confidence: "observed",
      updated: "2026-11-27",
      claim:
        "家庭医が「AIを使っています」と広告で示すと、1,030人のビネット実験で「使いません」と言う医師より温かさも有能さも低く見られ、予約したい気持ちも下がり、この不利は若い回答者ほど大きかった。",
      caveat:
        "架空広告のビネット実験であり、抄録に効果量は明記されていない。実際の行動選好と一致するかは別検証が必要。",
      source: "Reis et al., npj Digital Medicine, 2026-10-01",
      doi: "https://doi.org/10.1038/s41746-026-03361-3",
    },
    {
      id: "impression/0089",
      domain: "impression",
      confidence: "observed",
      updated: "2026-12-29",
      claim:
        "話者照合システムの声紋に基づくAI類似度は人間の声の類似度評価を近似でき、聞き手本人の声に似た音声は信頼性と好感度を高めるが、平均的な声では同様の効果が生じない。",
      caveat: "オンライン実験（分析対象N=94）。抄録に標準化効果量の記載はない。",
      source: "Jaggy, Schwan & Meyerhoff, PLOS ONE, 2025-03-05",
      doi: "https://doi.org/10.1371/journal.pone.0318890",
    },
    {
      id: "impression/0075",
      domain: "impression",
      confidence: "observed",
      updated: "2026-12-14",
      claim:
        "リーダーが自分の精神疾患を部下に打ち明けると、1,500人超の従業員を使った2つのシナリオ実験で道徳的だと見られて心理的安全性も上がり、有能さや社交性の評価はアルコール依存を打ち明けた場合を除いて下がらなかった。",
      caveat: "実際の職場リーダーではなくシナリオ実験。抄録に効果量の記載はない。",
      source: "Dael, Meister & Thatcher, Applied Psychology: Health and Well-Being, 2026-12-01",
      doi: "https://doi.org/10.1111/aphw.70243",
    },
    {
      id: "impression/0054",
      domain: "impression",
      confidence: "observed",
      updated: "2026-12-02",
      claim:
        "白人の回答者が黒人の相手と人種の話題で対話する3研究（819人）では、対話に「何も感じない」中立の気持ちが強いほど、他の感情を統制しても対話の評価・相手の評価・次も話したい気持ちが下がり、それは脅威ではなく関与の低下によっていた。",
      caveat:
        "オンライン上の想定パートナーとの対話であり、目標操作（Study 3）を除き中立感情については相関データである。",
      source: "Park & Gasper, Personality and Social Psychology Bulletin, 2026-11-30",
      doi: "https://doi.org/10.1177/01461672261497427",
    },
    {
      id: "impression/0080",
      domain: "impression",
      confidence: "observed",
      updated: "2026-12-15",
      claim:
        "道徳的な意見の違いを自分への脅威と受け取る傾向（道徳的防衛性）は、確信と頑なさ・感情的反応・人格の決めつけの3因子からなり、5研究で反対者から距離を置くことやイスラエル・ハマス紛争への分極的な反応を、道徳的確信を超えて予測した。",
      caveat: "自己報告尺度であり、研究ごとの個別Nは抄録に未記載。",
      source: "Kirkland et al., Communications Psychology, 2026-12-10",
      doi: "https://doi.org/10.1038/s44271-026-00546-0",
    },
    {
      id: "impression/0047",
      domain: "impression",
      confidence: "hypothesis",
      updated: "2026-11-30",
      claim:
        "連絡先を聞く・遊びに誘うといった友だちづくりの誘いについて、人は自分の誘いが相手に思うより厳しく見られると予想し（5つの事前登録研究、1,270人）、その予想は年長者ほど小さく、誘う意欲や実際の交友の広さも予測した（査読前）。",
      caveat: "PsyArXivの査読前論文（4件がビネット、1件がフィールド実験）。",
      source: "Liu, Young, Nagel & Wood, PsyArXiv preprint, 2026-11-17",
      doi: "https://doi.org/10.31234/osf.io/fzqdp",
    },
  ];

  // Update count labels dynamically so numbers never drift
  const totalCount = ENTRIES.length;
  const psychoCount = ENTRIES.filter((e) => e.domain === "psychotherapy").length;
  const imprCount = ENTRIES.filter((e) => e.domain === "impression").length;

  const sidebarNoteStrong = document.querySelector(".sidebar__note strong");
  if (sidebarNoteStrong) sidebarNoteStrong.textContent = `${totalCount}件`;

  const chapterVSummary = document.querySelector("#archive .chapter__summary");
  if (chapterVSummary) {
    chapterVSummary.textContent = `本稿で参照した知識ライブラリ${totalCount}件の結論・確度・限界・一次出典DOIを一覧化する。すべての知見は「何が言えて、何がまだ言えないか」とセットで読むべきである。`;
  }

  const allChip = document.querySelector('[data-filter-domain="all"]');
  const psychoChip = document.querySelector('[data-filter-domain="psychotherapy"]');
  const imprChip = document.querySelector('[data-filter-domain="impression"]');
  if (allChip) allChip.textContent = `すべて (${totalCount})`;
  if (psychoChip) psychoChip.textContent = `心理療法 (${psychoCount})`;
  if (imprChip) imprChip.textContent = `対人心理学 (${imprCount})`;

  /* ------------------------------------------------------------------------
     2. Reading Progress Bar & Active TOC Highlight (ScrollSpy)
     ------------------------------------------------------------------------ */
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.querySelector(".reading-progress");

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressFill) progressFill.style.width = `${pct.toFixed(1)}%`;
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const tocLinks = Array.from(document.querySelectorAll(".toc__link"));
  const sections = tocLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          tocLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.section === id));
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* Mobile TOC Toggle */
  const tocToggle = document.getElementById("tocToggle");
  const sidebarNav = document.getElementById("sidebarNav");
  if (tocToggle && sidebarNav) {
    tocToggle.addEventListener("click", () => {
      const open = sidebarNav.classList.toggle("is-open");
      tocToggle.setAttribute("aria-expanded", String(open));
      tocToggle.textContent = open ? "閉じる" : "目次";
    });

    tocLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 960) {
          sidebarNav.classList.remove("is-open");
          tocToggle.setAttribute("aria-expanded", "false");
          tocToggle.textContent = "目次";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Exhibit 3.1: Nonverbal Empathy × Attachment Style
     ------------------------------------------------------------------------ */
  const attachmentData = {
    average: {
      warmthVal: "大幅に上昇（d = 0.70）",
      warmthPct: "82%",
      compVal: "有意差なし（p = .141）",
      compPct: "24%",
      compAccent: false,
      note:
        "平均的には、非言語的共感は「親しみやすく温かい」という印象を強く作るが、それだけで専門的な有能さの証明にはならない。ビッグファイブ性格特性や本人の自己評価共感性による調整効果も見られなかった。",
    },
    insecure: {
      warmthVal: "大幅に上昇（d = 0.70）",
      warmthPct: "82%",
      compVal: "有意に上昇（温かさ＋有能さの二重シグナル）",
      compPct: "74%",
      compAccent: true,
      note:
        "不安型などの愛着が不安定な視聴者に限っては、視線・うなずき・柔らかな声といった非言語的共感が「温かさ」だけでなく「専門的な有能さ」の評価まで押し上げた。関係不安が強い相手ほど、非言語の安定感が信頼の土台になる。",
    },
  };

  const segBtns = Array.from(document.querySelectorAll(".segmented__btn"));
  const warmthVal = document.getElementById("warmthVal");
  const warmthBar = document.getElementById("warmthBar");
  const compVal = document.getElementById("compVal");
  const compBar = document.getElementById("compBar");
  const attachmentNote = document.getElementById("attachmentNote");

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.attachment;
      const d = attachmentData[mode];
      if (!d) return;

      segBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (warmthVal) warmthVal.textContent = d.warmthVal;
      if (warmthBar) warmthBar.style.width = d.warmthPct;
      if (compVal) {
        compVal.textContent = d.compVal;
        compVal.classList.toggle("mono-val--accent", d.compAccent);
      }
      if (compBar) {
        compBar.style.width = d.compPct;
        compBar.classList.toggle("meter-track__bar--accent", d.compAccent);
      }
      if (attachmentNote) attachmentNote.textContent = d.note;
    });
  });

  /* ------------------------------------------------------------------------
     4. Chapter V: Filterable Archive Renderer
     ------------------------------------------------------------------------ */
  const archiveList = document.getElementById("archiveList");
  let activeDomain = "all";
  let activeConf = "all";

  const renderArchive = () => {
    if (!archiveList) return;
    const filtered = ENTRIES.filter((item) => {
      const matchDomain = activeDomain === "all" || item.domain === activeDomain;
      const matchConf = activeConf === "all" || item.confidence === activeConf;
      return matchDomain && matchConf;
    });

    if (filtered.length === 0) {
      archiveList.innerHTML = `<p style="color: var(--ink-muted); padding: 1.5rem 0;">該当するエントリはありません。</p>`;
      return;
    }

    archiveList.innerHTML = filtered
      .map(
        (item) => `
      <details class="archive-item">
        <summary>
          <span class="archive-id">${item.id}</span>
          <span class="archive-conf archive-conf--${item.confidence}">${item.confidence}</span>
          <span class="archive-claim">${item.claim}</span>
          <span class="archive-plus" aria-hidden="true">+</span>
        </summary>
        <div class="archive-detail">
          <p><span class="archive-detail__label">CAVEAT</span>${item.caveat}</p>
          <p class="archive-detail__source">
            SOURCE: ${item.source} · UPDATED ${item.updated} ·
            <a href="${item.doi}" target="_blank" rel="noopener noreferrer">${item.doi}</a>
          </p>
        </div>
      </details>
    `
      )
      .join("");
  };

  document.querySelectorAll("[data-filter-domain]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDomain = btn.dataset.filterDomain;
      document
        .querySelectorAll("[data-filter-domain]")
        .forEach((b) => b.classList.toggle("is-active", b === btn));
      renderArchive();
    });
  });

  document.querySelectorAll("[data-filter-conf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeConf = btn.dataset.filterConf;
      document
        .querySelectorAll("[data-filter-conf]")
        .forEach((b) => b.classList.toggle("is-active", b === btn));
      renderArchive();
    });
  });

  renderArchive();
})();
