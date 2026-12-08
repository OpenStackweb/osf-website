---
templateKey: blog-post
title: OpenInfra’s Digital Sovereignty Guides Are Now Available in Japanese
author: Jimmy McArthur
date: 2026-12-08T14:00:00.000Z
category:
  - value: category-h2Ztx9rpD
    label: Community
  - value: category-KMY0e6q9N
    label: OpenStack
hidePost: false
seo:
  title: OpenInfra’s Digital Sovereignty Guides Are Now Available in Japanese
  description: Read the announcement in English or Japanese, meet the contributors
    who translated the digital sovereignty guides, and explore how to use them
    when designing a cloud or evaluating providers.
  url: https://openinfra.org/blog/openinfra-digital-sovereignty-guides-in-japanese
  twitterUsername: "@OpenInfraDev"
---

<nav aria-label="Article language / 記事の言語"><a href="#english" lang="en">English</a> | <a href="#japanese" lang="ja">日本語</a></nav>

<section id="english" lang="en" aria-label="English">

If a cloud provider ends support for a platform, the hospitals and public agencies that depend on it still have services to run. Infrastructure teams around the world face the same question. Do they have the access, skills, and authority to keep those services running with a different provider? That’s one practical test of digital sovereignty.

Open source gives operators the freedom to inspect the code, maintain it themselves, or choose someone else to support it. Regional partners help make those options usable. An engineer in Japan can test a recovery procedure with a local operator, document it in Japanese, and contribute a fix upstream that other operators can use.

OpenInfra’s [Japanese digital sovereignty resources](https://openinfra.org/digital-sovereignty-jp/) include an overview, two technical guides, and Japanese versions of all three reference architecture diagrams.

### Why these guides matter in Japan now

In March, Japan’s Digital Agency [confirmed that Sakura Cloud had met the technical requirements](https://www.digital.go.jp/en/policies/gov_cloud) to host production workloads on the Government Cloud. A few months later, the agency [announced a trial of three Japanese-developed language models](https://www.digital.go.jp/en/news/7eef939d-1c58-4229-b210-7b5adc9af590) on Sakura Cloud. The results will help inform future procurement, giving public agencies a way to evaluate the models and the infrastructure they run on together.

There’s a concrete example in healthcare, too. At KDDI’s Osaka Sakai data center, the Medical Engineering Institute [tested a medical AI model on text from electronic health records](https://newsroom.kddi.com/news/detail/kddi_nr-1211_4785.html). KDDI plans to expand the range of models customers can run there while keeping sensitive data in Japan. For an operator designing a service like that, the next questions are practical ones. Who holds the encryption keys? Who can investigate an incident? If a provider changes its terms, what would it take to keep the service running?

### Putting the guides to work

If you’re designing a cloud, start with [Best Practices with OpenInfra for Digital Sovereignty](https://openinfra.org/best-practices-with-openinfra-for-digital-sovereignty-jp/). The Japanese diagrams give architecture, security, and operations teams a common reference for decisions such as who manages encryption keys and how services recover when a component fails.

If you’re evaluating providers, the [OpenStack and Proprietary Clouds Comparison Guide](https://openinfra.org/openstack-vs-proprietary-clouds-a-digital-sovereignty-comparison-guide-jp/) puts the options side by side. Bring it to your next vendor conversation and pick a question to test. Can your team restore a workload on another platform? What access, support, and data transfer costs would that involve?

### The Japanese translation team

The OpenInfra Foundation partnered with the Linux Foundation and the Cloud Native Computing Foundation (CNCF) to produce the Japanese edition. We’re grateful to the three members of Japan’s open source community who translated and reviewed the material.

- **武藤 周**　日本電気株式会社 (NEC Corporation), CNCF Ambassador and TODO OSPO Ambassador

- **稲生 章人**　日本電気株式会社 (NEC Corporation)

- **松下 意悟**　NTTドコモビジネス株式会社 (NTT DOCOMO BUSINESS)

We’d like to hear from operators in Japan who have tested moving a workload between providers. What moved easily, and where did you still need the original provider’s help? To share your experience or get involved with the [OpenInfra Digital Sovereignty Working Group](https://openinfrafoundation.formstack.com/forms/digital_sovereignty_wg_interest_form), email us at [ecosystem@openinfra.org](mailto:ecosystem@openinfra.org).

</section>

<section id="japanese" lang="ja" aria-labelledby="japanese-title">

<h2 id="japanese-title">OpenInfra デジタル主権ガイドの日本語版を公開しました</h2>

クラウドプロバイダーがプラットフォームのサポートを終了しても、それを利用する病院や行政機関はサービスを止めるわけにはいきません。世界各地のインフラ運用チームに共通するのは、別のプロバイダーに切り替えてもサービスを継続できるかという問いです。必要なシステムやデータにアクセスできるか。運用を引き継ぐ技術と権限があるか。これは、デジタル主権を実務の面から確かめる一つの方法です。

オープンソースであれば、運用者はコードを調べ、自分たちで保守することも、別の事業者にサポートを依頼することもできます。そうした選択肢を現場で生かすうえで、地域のパートナーが力を発揮します。たとえば、日本のエンジニアが地域の運用者と一緒に復旧手順を検証し、日本語で文書化する。その過程で見つけた不具合の修正を開発元のプロジェクトに還元すれば、他の地域の運用者もその成果を利用できます。

OpenInfra の[デジタル主権に関する日本語版資料](https://openinfra.org/digital-sovereignty-jp/)には、デジタル主権の概要、2 本の技術ガイド、日本語で読める 3 点のリファレンスアーキテクチャ図を掲載しています。

### 今、日本でこのガイドが役立つ理由

2026 年 3 月、デジタル庁は、[「さくらのクラウド」がガバメントクラウドの技術要件をすべて満たし、本番環境を提供できることを確認しました](https://www.digital.go.jp/policies/gov_cloud)。その数か月後には、国内で開発された 3 種類の言語モデルを[「さくらのクラウド」上で試用すると発表しました](https://www.digital.go.jp/news/7eef939d-1c58-4229-b210-7b5adc9af590)。この試用を通じて、行政機関はモデルとその実行基盤を併せて評価し、結果を今後の調達に生かすことができます。

医療分野にも具体例があります。株式会社医用工学研究所は、KDDI の大阪堺データセンターで、[電子カルテのテキストデータを使って医療特化型の AI モデルを検証しました](https://newsroom.kddi.com/news/detail/kddi_nr-1211_4785.html)。KDDI は、顧客が機密データを国内で管理したまま利用できるモデルの選択肢を広げる予定です。こうしたサービスを設計する運用者には、具体的に確かめておきたいことがあります。暗号鍵を持つのは誰か。インシデントが起きたとき、誰が調査できるのか。プロバイダーが契約条件を変えたとき、サービスを継続するには何が必要か。

### ガイドの活用方法

クラウドを設計する方には、[「デジタル主権のための OpenInfra 活用のベストプラクティス」](https://openinfra.org/best-practices-with-openinfra-for-digital-sovereignty-jp/)がおすすめです。日本語の構成図を囲んで、設計、セキュリティ、運用の各チームが、暗号鍵を誰が管理するのか、コンポーネントの障害時にどうサービスを復旧するのかを一緒に検討できます。

プロバイダーを選定する方は、[「OpenStack とプロプライエタリなクラウド：デジタル主権の比較ガイド」](https://openinfra.org/openstack-vs-proprietary-clouds-a-digital-sovereignty-comparison-guide-jp/)で選択肢を比較できます。次の打ち合わせで、実際に検証したい項目を一つ選んでみてください。たとえば、自分たちのチームでワークロードを別のプラットフォームに復元できるでしょうか。そのためにどのようなアクセス権やサポートが必要で、データ転送にはいくらかかるでしょうか。

### 日本語版の翻訳チーム

OpenInfra Foundation は、Linux Foundation および Cloud Native Computing Foundation（CNCF）と協力して日本語版を制作しました。翻訳とレビューを担当してくださった、日本のオープンソースコミュニティの皆さまに感謝します。

- **武藤 周**　日本電気株式会社、CNCF Ambassador、TODO OSPO Ambassador
- **稲生 章人**　日本電気株式会社
- **松下 意悟**　NTTドコモビジネス株式会社

日本でプロバイダー間のワークロード移行を検証された運用者の皆さま、どの部分はスムーズに移行でき、どこで元のプロバイダーの協力が必要でしたか。ご経験を共有いただける方や、[OpenInfra Digital Sovereignty Working Group](https://openinfrafoundation.formstack.com/forms/digital_sovereignty_wg_interest_form)の活動に関心のある方は、[ecosystem@openinfra.org](mailto:ecosystem@openinfra.org) までご連絡ください。

</section>
