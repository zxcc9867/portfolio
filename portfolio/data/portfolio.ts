import type {
  AchievementDetail,
  Certification,
  ImpactMetric,
  LocalizedText,
  ProjectCard,
  ProjectVisibility,
} from "@/types/portfolio";

const l = (ja: string, ko: string, en: string): LocalizedText => ({ ja, ko, en });

export const impactMetrics: ImpactMetric[] = [
  {
    id: "sandbox",
    value: "30 → 2 min",
    label: l("Sandbox発行", "Sandbox 발급", "Sandbox provisioning"),
    detail: l("リードタイム93%短縮・手動エラー0%", "리드타임 93% 단축·수작업 오류 0%", "93% faster with 0% manual errors"),
    chart: { before: 30, after: 2, unit: "min" },
  },
  {
    id: "deployment",
    value: "30 → 5 min",
    label: l("サーバーレス移行後のデプロイ", "서버리스 전환 후 배포", "Deployment after serverless migration"),
    detail: l("月額43 USD削減・所要時間83%短縮", "월 43 USD 절감·소요 시간 83% 단축", "USD 43/month saved and 83% faster"),
    chart: { before: 30, after: 5, unit: "min" },
  },
  {
    id: "access",
    value: "5 h / month",
    label: l("権限付与オペレーション削減", "권한 발급 운영 시간 절감", "Access-provisioning work removed"),
    detail: l("リアルタイム通知でSLA漏れ0件", "실시간 알림으로 SLA 누락 0건", "Zero SLA misses through real-time notifications"),
  },
];

export const deliveryLoop = [
  {
    step: "Discover",
    evidence: l("運用担当者へのヒアリングとボトルネック分析", "운영 담당자 인터뷰와 병목 분석", "Operator interviews and bottleneck analysis"),
  },
  {
    step: "Scope",
    evidence: l("承認境界・データ要件・失敗時の扱いを定義", "승인 경계·데이터 요건·실패 처리를 정의", "Define approval boundaries, data needs, and failure modes"),
  },
  {
    step: "Build",
    evidence: l("Lambda、Step Functions、React、Pythonで実装", "Lambda, Step Functions, React, Python으로 구현", "Implement with Lambda, Step Functions, React, and Python"),
  },
  {
    step: "Deploy",
    evidence: l("IaC、CI/CD、段階的ロールアウト、運用通知", "IaC, CI/CD, 단계적 배포, 운영 알림", "IaC, CI/CD, staged rollout, and operational notifications"),
  },
  {
    step: "Measure",
    evidence: l("時間・コスト・エラー率・SLAで効果を確認", "시간·비용·오류율·SLA로 효과 측정", "Measure time, cost, error rate, and SLA outcomes"),
  },
  {
    step: "Standardize",
    evidence: l("テスト、ガードレール、共通モジュールへ還元", "테스트, 가드레일, 공통 모듈로 표준화", "Turn learnings into tests, guardrails, and reusable modules"),
  },
];

export const achievements: AchievementDetail[] = [
  {
    slug: "aws-cost-optimization-agent",
    kind: "professional",
    visibility: "professional-sanitized",
    title: l("AWS基盤コスト最適化AIエージェント", "AWS 기반 비용 최적화 AI 에이전트", "AWS Cost Optimization AI Agent"),
    kicker: l("Professional · Sanitized", "Professional · Sanitized", "Professional · Sanitized"),
    summary: l(
      "分散したインフラ情報をTool Callingで集め、不足データをユーザーへ問い返しながら、運用者が検証できる改善案へ変換するエージェント。",
      "분산된 인프라 정보를 Tool Calling으로 모으고, 부족한 데이터를 사용자에게 다시 요청해 운영자가 검증 가능한 개선안으로 바꾸는 에이전트입니다.",
      "An agent that gathers distributed infrastructure evidence through tool calling, asks for missing inputs, and produces recommendations operators can verify."
    ),
    period: "2025.06 — Present",
    technologies: ["AWS Bedrock", "Strands Agents", "LangChain", "Python", "React", "Slack", "Tool Calling"],
    problem: l(
      "アプリケーションコード、DBログ、クラウドメトリクスが分散し、コスト改善の判断に必要な証拠を人手で集める負荷が高かった。",
      "애플리케이션 코드, DB 로그, 클라우드 메트릭이 흩어져 있어 비용 개선 판단에 필요한 근거를 사람이 모으는 부담이 컸습니다.",
      "Application code, database logs, and cloud metrics were fragmented, making evidence collection for cost decisions slow and manual."
    ),
    stakeholders: l(
      "インフラ運用者、アプリケーション担当者、コスト管理者。",
      "인프라 운영자, 애플리케이션 담당자, 비용 관리자.",
      "Infrastructure operators, application owners, and cost stakeholders."
    ),
    constraints: [
      l("機密データを扱うため、取得範囲と出力内容を制御する必要がある。", "민감한 운영 데이터를 다루므로 수집 범위와 출력 제어가 필요했습니다.", "Sensitive operational data required strict retrieval and output boundaries."),
      l("必要なデータが欠けた状態で断定的な提案を出してはならない。", "필수 데이터가 빠진 상태에서 단정적인 제안을 하면 안 됩니다.", "The agent must not make confident recommendations with missing evidence."),
      l("WebとSlackの双方で対話の文脈を維持する必要がある。", "웹과 Slack 양쪽에서 대화 맥락을 유지해야 했습니다.", "Conversation context had to persist across web and Slack surfaces."),
    ],
    role: l(
      "企画、技術スコープ、エージェント設計、React UI、セッション管理、テスト、運用までを一人で担当。",
      "기획, 기술 범위 설정, 에이전트 설계, React UI, 세션 관리, 테스트와 운영을 단독 담당했습니다.",
      "Owned product framing, technical scope, agent design, React UI, session handling, testing, and operations."
    ),
    decisions: [
      {
        title: l("検索ではなくTool Calling", "검색이 아닌 Tool Calling", "Tool calling over broad retrieval"),
        detail: l("データ種別ごとに取得ツールを分離し、エージェントが必要な証拠だけを呼び出す構成にした。", "데이터 종류별 도구를 분리하고 에이전트가 필요한 근거만 호출하도록 설계했습니다.", "Separated data access by tool so the agent requests only the evidence needed for the current analysis."),
        tradeoff: l("実装は増えるが、取得元・権限・失敗点を追跡しやすい。", "구현량은 늘지만 데이터 출처·권한·실패 지점을 추적하기 쉽습니다.", "More implementation work, but clearer provenance, permissions, and failure isolation."),
      },
      {
        title: l("不足情報を対話で回収", "부족한 정보를 대화로 회수", "Recover missing evidence through dialogue"),
        detail: l("必須入力を検証し、情報不足や形式エラー時は追加情報を要求するフィードバックループを実装。", "필수 입력을 검증하고 누락이나 형식 오류 시 추가 정보를 요청하는 피드백 루프를 구현했습니다.", "Validated required inputs and added a feedback loop that requests missing or malformed information."),
        tradeoff: l("回答は一往復増えるが、根拠のない提案を減らせる。", "응답 왕복은 늘지만 근거 없는 제안을 줄일 수 있습니다.", "Adds conversational turns, but reduces unsupported recommendations."),
      },
      {
        title: l("提案と実行を分離", "제안과 실행 분리", "Separate recommendation from execution"),
        detail: l("AIは分析と提案に限定し、変更適用は運用者の確認後に行う境界を設けた。", "AI는 분석과 제안까지만 수행하고 변경은 운영자 검토 뒤 진행하도록 경계를 뒀습니다.", "Kept the AI in an analysis-and-recommendation role, with operators retaining change approval."),
        tradeoff: l("完全自動化より速度は落ちるが、安全性と説明責任を優先。", "완전 자동화보다 느리지만 안전성과 설명 가능성을 우선했습니다.", "Slower than full automation, but safer and more accountable."),
      },
    ],
    architecture: [
      { label: l("運用データ", "운영 데이터", "Operational evidence"), detail: l("Code / Logs / Metrics", "Code / Logs / Metrics", "Code / Logs / Metrics") },
      { label: l("専用ツール群", "전용 도구", "Scoped tools"), detail: l("権限・形式を分離", "권한·형식 분리", "Separated permissions and schemas") },
      { label: l("Bedrock Agent", "Bedrock Agent", "Bedrock agent"), detail: l("推論・不足判定", "추론·누락 판단", "Reasoning and gap detection") },
      { label: l("人による確認", "운영자 검토", "Human review"), detail: l("ガードレール", "가드레일", "Operational guardrail") },
      { label: l("Web / Slack", "Web / Slack", "Web / Slack"), detail: l("継続セッション", "연속 세션", "Persistent sessions") },
    ],
    operations: [
      l("ツールごとのエラーを分離し、ユーザーへ再試行・追加情報の選択肢を返す。", "도구별 오류를 분리하고 재시도나 추가 정보 제공 선택지를 사용자에게 돌려줍니다.", "Isolate tool failures and return actionable retry or evidence requests."),
      l("セッション単位で文脈を保持し、WebとSlackの双方から分析を継続できる。", "세션 단위로 맥락을 유지해 Web과 Slack에서 분석을 이어갈 수 있습니다.", "Persist context per session across web and Slack channels."),
      l("出力ガードレールとシステムプロンプトをテストし、分析手順の一貫性を確認。", "출력 가드레일과 시스템 프롬프트를 테스트해 분석 절차의 일관성을 확인합니다.", "Test output guardrails and prompts for consistent analytical steps."),
    ],
    outcomes: [
      l("分散データを一つの対話フローで確認できる運用者向けプロトタイプを構築。", "분산 데이터를 하나의 대화 흐름에서 확인하는 운영자용 프로토타입을 구축했습니다.", "Built an operator-facing prototype that unifies distributed evidence in one dialogue."),
      l("データ不足時の自動フィードバックと、Web / Slackのマルチチャネル利用を実現。", "데이터 누락 자동 피드백과 Web / Slack 멀티채널 이용을 구현했습니다.", "Implemented missing-data feedback and multi-channel access through web and Slack."),
      l("未検証の削減額は公開せず、意思決定支援と安全な運用境界を成果として提示。", "검증되지 않은 절감액은 공개하지 않고 의사결정 지원과 안전한 운영 경계를 성과로 제시합니다.", "No unverified savings claim; impact is framed around decision support and safe operating boundaries."),
    ],
    reflection: [
      l("FDE的な価値はモデル選定より、現場データへの接続、失敗時の扱い、利用者の意思決定にある。", "FDE 관점의 가치는 모델 선택보다 현장 데이터 연결, 실패 처리, 사용자의 의사결정에 있습니다.", "The FDE value lies less in model choice and more in data access, failure handling, and user decisions."),
      l("次の段階では提案の採用率、再質問率、運用者の確認時間を計測する。", "다음 단계에서는 제안 채택률, 재질문 비율, 운영자 검토 시간을 측정할 계획입니다.", "Next, measure recommendation adoption, clarification rate, and operator review time."),
    ],
    disclosure: l("会社名のみ公開。内部コード、アカウント、リソース名、データ、画面は非公開。", "회사명만 공개하며 내부 코드, 계정, 리소스명, 데이터, 실제 화면은 비공개입니다.", "Company name only; no internal code, accounts, resource names, data, or real screens are disclosed."),
    impactIds: [],
  },
  {
    slug: "aws-sandbox-self-service",
    kind: "professional",
    visibility: "professional-sanitized",
    title: l("AWS Sandbox Self-Service Automation", "AWS Sandbox Self-Service Automation", "AWS Sandbox Self-Service Automation"),
    kicker: l("Professional · Sanitized", "Professional · Sanitized", "Professional · Sanitized"),
    summary: l(
      "申請からAWSアカウント発行、権限割当、通知までをサーバーレスで自動化し、待ち時間と手作業を取り除いたセルフサービス基盤。",
      "신청부터 AWS 계정 발급, 권한 할당, 알림까지 서버리스로 자동화해 대기와 수작업을 제거한 셀프서비스 기반입니다.",
      "A serverless self-service workflow that automated AWS account creation, access assignment, and notification from request to completion."
    ),
    period: "2024.12 — 2025.03",
    technologies: ["AWS Step Functions", "Lambda", "Organizations", "Identity Center", "CDK", "Slack", "pytest", "moto"],
    problem: l(
      "AWS学習用Sandboxの申請後、管理者がアカウント作成、権限付与、通知を手作業で行い、利用者は平均30分待っていた。",
      "AWS 학습용 Sandbox 신청 후 관리자가 계정 생성, 권한 부여, 알림을 수작업으로 처리해 사용자가 평균 30분을 기다렸습니다.",
      "After a sandbox request, administrators manually created accounts, assigned access, and sent notifications, leaving users waiting about 30 minutes."
    ),
    stakeholders: l("社内エンジニア、承認者、クラウド運用担当者。", "사내 엔지니어, 승인자, 클라우드 운영 담당자.", "Internal engineers, approvers, and cloud operations staff."),
    constraints: [
      l("専用の開発AWS環境がなく、本番へ直接試行できない。", "별도 개발 AWS 환경이 없어 운영 환경에서 직접 실험할 수 없었습니다.", "No separate AWS development environment was available for trial deployments."),
      l("承認、Organizations、Identity Center間の非同期処理と失敗復旧が必要。", "승인, Organizations, Identity Center 사이 비동기 처리와 실패 복구가 필요했습니다.", "Approval, Organizations, and Identity Center introduced asynchronous steps and recovery needs."),
      l("既存ガバナンスと予算ガードレールを維持する必要がある。", "기존 거버넌스와 예산 가드레일을 유지해야 했습니다.", "Existing governance and budget guardrails had to remain intact."),
    ],
    role: l(
      "運用のボトルネック分析、要件定義、設計、実装、pytest/motoテスト、デプロイ、運用保守をプロジェクトオーナーとして担当。",
      "운영 병목 분석, 요구사항 정의, 설계, 구현, pytest/moto 테스트, 배포와 운영을 프로젝트 오너로 담당했습니다.",
      "Acted as project owner across bottleneck discovery, requirements, design, implementation, pytest/moto tests, deployment, and operations."
    ),
    decisions: [
      {
        title: l("Step Functionsで状態を明示", "Step Functions로 상태를 명시", "Make state explicit with Step Functions"),
        detail: l("承認、作成待ち、権限割当、通知を状態として分離し、再試行箇所を明確にした。", "승인, 생성 대기, 권한 할당, 알림을 상태로 분리해 재시도 지점을 명확히 했습니다.", "Separated approval, account wait, access assignment, and notification into explicit states."),
        tradeoff: l("単一Lambdaより構成は増えるが、可視性と復旧性が高い。", "단일 Lambda보다 구성은 늘지만 가시성과 복구성이 높습니다.", "More components than one Lambda, but much clearer observability and recovery."),
      },
      {
        title: l("管理者のワンクリック承認", "관리자 원클릭 승인", "One-click human approval"),
        detail: l("リスクのある発行判断は人に残し、それ以外を自動化した。", "위험이 있는 발급 판단은 사람에게 남기고 나머지를 자동화했습니다.", "Kept the risk-bearing issuance decision with a human and automated everything after it."),
        tradeoff: l("完全無人化ではないが、統制を保ったまま待ち時間を削減。", "완전 무인화는 아니지만 통제를 유지하면서 대기 시간을 줄였습니다.", "Not fully unattended, but preserves governance while removing most delay."),
      },
      {
        title: l("クラウドAPIをmotoでモック", "클라우드 API를 moto로 모킹", "Mock cloud APIs with moto"),
        detail: l("開発環境がない制約に対し、状態遷移と主要Lambdaをローカル単体テストできるようにした。", "개발 환경이 없는 제약에서 상태 전이와 주요 Lambda를 로컬 단위 테스트하도록 만들었습니다.", "Enabled local unit testing of state transitions and core Lambdas without a cloud dev account."),
        tradeoff: l("実サービスとの差分は残るため、段階的な本番確認を併用。", "실서비스 차이는 남으므로 단계적 운영 검증을 병행했습니다.", "Mocks cannot cover every service behavior, so production rollout remained staged."),
      },
    ],
    architecture: [
      { label: l("申請", "신청", "Request"), detail: l("社内ワークフロー", "사내 워크플로", "Internal workflow") },
      { label: l("承認", "승인", "Approval"), detail: l("Slack one-click", "Slack one-click", "Slack one-click") },
      { label: l("State Machine", "State Machine", "State machine"), detail: l("再試行・待機・分岐", "재시도·대기·분기", "Retry, wait, branch") },
      { label: l("Provisioning", "Provisioning", "Provisioning"), detail: l("Organizations / Identity", "Organizations / Identity", "Organizations / Identity") },
      { label: l("通知・監査", "알림·감사", "Notify & audit"), detail: l("利用者 / 運用者", "사용자 / 운영자", "User / operator") },
    ],
    operations: [
      l("CloudWatch Logsで状態遷移と失敗箇所を追跡し、再実行可能な単位を分離。", "CloudWatch Logs에서 상태 전이와 실패 지점을 추적하고 재실행 단위를 분리했습니다.", "Trace state transitions and failures in CloudWatch Logs with isolated retry units."),
      l("CDKとGitHub Actionsで変更をコード化し、レビュー後にデプロイ。", "CDK와 GitHub Actions로 변경을 코드화하고 리뷰 후 배포했습니다.", "Codified changes with CDK and GitHub Actions, deployed after review."),
      l("pytest/motoで主要分岐、異常系、再試行を検証。", "pytest/moto로 주요 분기, 예외, 재시도를 검증했습니다.", "Covered core branches, failure paths, and retry behavior with pytest/moto."),
    ],
    outcomes: [
      l("発行リードタイムを30分から2分へ短縮（93%）。", "발급 리드타임을 30분에서 2분으로 단축했습니다(93%).", "Reduced provisioning lead time from 30 minutes to 2 minutes (93%)."),
      l("手動操作を排除し、観測期間のヒューマンエラー発生率0%。", "수작업을 제거해 관측 기간 인적 오류 0%를 달성했습니다.", "Removed manual steps and recorded 0% human error during the observed period."),
      l("承認者の操作を一回に集約し、利用者が自律的に検証環境を得られるようにした。", "승인자 작업을 한 번으로 줄이고 사용자가 자율적으로 검증 환경을 받을 수 있게 했습니다.", "Reduced approver work to one action and enabled self-service access for users."),
    ],
    reflection: [
      l("最も大きな価値は技術刷新ではなく、利用者の待ち時間と運用者の割り込みを同時に減らしたこと。", "가장 큰 가치는 기술 교체보다 사용자 대기와 운영자 인터럽트를 함께 줄인 점입니다.", "The core value was reducing user wait time and operator interruption together—not simply modernizing the stack."),
      l("今なら契約テストと障害注入を追加し、外部サービス境界の復旧性をさらに検証する。", "지금이라면 계약 테스트와 장애 주입을 추가해 외부 서비스 경계의 복구성을 더 검증하겠습니다.", "Next iteration would add contract tests and fault injection at external service boundaries."),
    ],
    disclosure: l("株式会社マイナビでの実務。内部コード、アカウント、リソース名、データ、画面を除外した一般化事例。", "株式会社マイナビ 실무 사례로 내부 코드, 계정, 리소스명, 데이터, 화면을 제외한 일반화된 내용입니다.", "Professional work at Mynavi, generalized without internal code, accounts, resource names, data, or screens."),
    impactIds: ["sandbox"],
  },
  {
    slug: "market-lens",
    kind: "personal",
    visibility: "private",
    title: l("Market Lens / Stock Dashboard", "Market Lens / Stock Dashboard", "Market Lens / Stock Dashboard"),
    kicker: l("Private Personal Build · Sanitized", "Private Personal Build · Sanitized", "Private Personal Build · Sanitized"),
    summary: l(
      "複数市場と証券APIの違いを正規化し、リアルタイム状態、チャート、AI分析、リスク表示を一つの画面に統合する個人開発。",
      "여러 시장과 증권 API의 차이를 정규화하고 실시간 상태, 차트, AI 분석, 리스크 표시를 한 화면에 통합한 개인 프로젝트입니다.",
      "A private personal build that normalizes multiple market and brokerage APIs into one real-time dashboard with charts, AI analysis, and risk controls."
    ),
    period: "2025 — Present",
    technologies: ["Next.js", "TypeScript", "KIS", "Kiwoom", "Cloudflare Durable Objects", "OpenAI", "Lightweight Charts"],
    problem: l(
      "市場・証券会社ごとにシンボル、取引時間、リアルタイム接続、欠損値の扱いが異なり、単一UIで安全に比較するのが難しい。",
      "시장과 증권사마다 심볼, 거래 시간, 실시간 연결, 결측값 처리가 달라 하나의 UI에서 안전하게 비교하기 어렵습니다.",
      "Markets and brokerages differ in symbols, sessions, streaming behavior, and missing-data semantics, making a trustworthy unified UI difficult."
    ),
    stakeholders: l("個人投資家としての自分と、将来の検証ユーザー。", "개인 투자자인 본인과 향후 검증 사용자.", "Myself as an individual investor and future validation users."),
    constraints: [
      l("実時間データには接続数・レート制限・市場時間の差がある。", "실시간 데이터는 연결 수, 호출 제한, 시장 시간 차이가 있습니다.", "Real-time data has connection, rate-limit, and market-session constraints."),
      l("欠損データを推測値で埋めると投資判断を誤らせる。", "결측 데이터를 추정치로 채우면 투자 판단을 오도할 수 있습니다.", "Guessing missing values could mislead investment decisions."),
      l("非公開の認証情報と取引ロジックを公開サイトから分離する必要がある。", "비공개 인증 정보와 거래 로직을 공개 사이트에서 분리해야 합니다.", "Private credentials and trading logic must stay separate from the public portfolio."),
    ],
    role: l("プロダクト設計、データ正規化、リアルタイム基盤、Next.js UI、AI分析、テスト、運用を個人で担当。", "제품 설계, 데이터 정규화, 실시간 기반, Next.js UI, AI 분석, 테스트와 운영을 단독 담당했습니다.", "Sole owner of product design, data normalization, real-time infrastructure, Next.js UI, AI analysis, tests, and operations."),
    decisions: [
      {
        title: l("プロバイダー差分を境界で吸収", "프로바이더 차이를 경계에서 흡수", "Normalize provider differences at the boundary"),
        detail: l("市場・証券APIごとのレスポンスを共通ドメインモデルへ変換し、UIから差分を切り離した。", "시장·증권 API 응답을 공통 도메인 모델로 바꿔 UI에서 차이를 분리했습니다.", "Convert each market and brokerage response into a shared domain model before it reaches the UI."),
        tradeoff: l("アダプター保守は増えるが、画面と分析ロジックを単純化できる。", "어댑터 유지보수는 늘지만 화면과 분석 로직은 단순해집니다.", "Adapters add maintenance, but simplify both UI and analysis logic."),
      },
      {
        title: l("Durable Objectsで接続状態を管理", "Durable Objects로 연결 상태 관리", "Manage connection state with Durable Objects"),
        detail: l("購読と接続を集約し、クライアントごとの重複接続を抑える構成を採用。", "구독과 연결을 모아 클라이언트별 중복 연결을 줄였습니다.", "Aggregate subscriptions and connection state to reduce duplicate upstream connections."),
        tradeoff: l("分散状態の設計が必要だが、接続制約とスケールを扱いやすい。", "분산 상태 설계가 필요하지만 연결 제약과 확장을 다루기 쉽습니다.", "Requires distributed-state design, but handles connection constraints and scale more predictably."),
      },
      {
        title: l("欠損を隠さず表示", "결측을 숨기지 않고 표시", "Surface missing data explicitly"),
        detail: l("値の由来、更新時刻、欠損状態をUIとAI入力に保持した。", "값의 출처, 갱신 시각, 결측 상태를 UI와 AI 입력에 유지했습니다.", "Preserve provenance, freshness, and missing-state signals in both UI and AI inputs."),
        tradeoff: l("画面は複雑になるが、誤った確信を避けられる。", "화면은 복잡해지지만 잘못된 확신을 피할 수 있습니다.", "The interface is more explicit, but avoids false confidence."),
      },
    ],
    architecture: [
      { label: l("市場データ", "시장 데이터", "Market feeds"), detail: l("Multi-market", "Multi-market", "Multi-market") },
      { label: l("KIS / Kiwoom", "KIS / Kiwoom", "KIS / Kiwoom"), detail: l("認証・レート制限", "인증·호출 제한", "Auth and rate limits") },
      { label: l("正規化層", "정규화 계층", "Normalization layer"), detail: l("共通モデル", "공통 모델", "Shared domain model") },
      { label: l("Realtime State", "Realtime State", "Realtime state"), detail: l("Durable Objects", "Durable Objects", "Durable Objects") },
      { label: l("Next.js / AI", "Next.js / AI", "Next.js / AI"), detail: l("可視化・分析・警告", "시각화·분석·경고", "Charts, analysis, warnings") },
    ],
    operations: [
      l("プロバイダー障害・市場休場・期限切れ認証を別状態として扱う。", "프로바이더 장애, 휴장, 인증 만료를 별도 상태로 처리합니다.", "Model provider outages, closed sessions, and expired credentials as distinct states."),
      l("ユニット・統合・E2Eテストを分け、データ変換と主要ユーザーフローを検証。", "단위·통합·E2E 테스트를 나눠 데이터 변환과 주요 사용자 흐름을 검증합니다.", "Separate unit, integration, and E2E coverage for transforms and core user flows."),
      l("秘密情報はサーバー側に限定し、公開ポートフォリオにはソースリンクを出さない。", "비밀정보는 서버 측에 한정하고 공개 포트폴리오에는 소스 링크를 노출하지 않습니다.", "Keep credentials server-side and expose no source link from the public portfolio."),
    ],
    outcomes: [
      l("複数市場のリアルタイムデータを一つのUIで比較できる基盤を構築。", "여러 시장의 실시간 데이터를 하나의 UI에서 비교하는 기반을 구축했습니다.", "Built a foundation for comparing real-time data across multiple markets in one UI."),
      l("データの欠損・鮮度・出所を保持し、AI分析にも同じリスク情報を渡す設計を実装。", "데이터 누락, 신선도, 출처를 보존하고 AI 분석에도 같은 리스크 정보를 전달하도록 설계했습니다.", "Implemented provenance, freshness, and missing-data signals across UI and AI analysis."),
      l("非公開の実装を守りながら、設計判断とリスク統制をケーススタディとして一般化。", "비공개 구현을 보호하면서 설계 판단과 리스크 통제를 일반화해 공개합니다.", "Generalized architecture decisions and risk controls while keeping the implementation private."),
    ],
    reflection: [
      l("金融UIでは機能量より、欠損や遅延を利用者が理解できることが重要。", "금융 UI에서는 기능 수보다 결측과 지연을 사용자가 이해하는 것이 중요합니다.", "In financial interfaces, making gaps and latency understandable matters more than feature count."),
      l("公開前には紙上取引によるユーザー検証と、免責・リスク表現のレビューを追加する。", "공개 전에는 모의 거래 사용자 검증과 면책·리스크 표현 리뷰를 추가할 계획입니다.", "Before any public release, add paper-trading validation and a review of risk and disclaimer language."),
    ],
    disclosure: l("個人の非公開リポジトリ。画面、認証情報、取引ロジック、ソースURLは非公開。", "개인 비공개 저장소이며 화면, 인증 정보, 거래 로직, 소스 URL은 공개하지 않습니다.", "Private personal repository; no screens, credentials, trading logic, or source URL are disclosed."),
    impactIds: [],
  },
];

export const publicBuilds: ProjectCard[] = [
  {
    slug: "study-room",
    visibility: "public",
    title: "studyRoom",
    description: l("Web・Expo・Supabaseを横断した学習コミュニティ。", "Web·Expo·Supabase를 아우르는 학습 커뮤니티입니다.", "A learning community spanning web, Expo, and Supabase."),
    evidence: l("RLS、Edge Functions、Slack/Web Push、メール、Three.js、テスト、CIまで含む最も完成度の高い公開ビルド。", "RLS, Edge Functions, Slack/Web Push, 이메일, Three.js, 테스트와 CI까지 갖춘 가장 완성도 높은 공개 빌드입니다.", "The strongest public build, covering RLS, Edge Functions, Slack/Web Push, email, Three.js, tests, and CI."),
    technologies: ["React", "TypeScript", "Expo", "Supabase", "Edge Functions", "Vitest"],
    links: [{ label: l("GitHub", "GitHub", "GitHub"), href: "https://github.com/zxcc9867/studyRoom", kind: "source" }],
  },
  {
    slug: "realtime-guestbook",
    visibility: "public",
    title: "Realtime Guestbook",
    description: l("画像付きメッセージをリアルタイム共有するゲストブック。", "이미지 메시지를 실시간 공유하는 게스트북입니다.", "A guestbook for sharing image-backed messages in real time."),
    evidence: l("Supabase Realtime、Storage、PostgresとVitestによるデータ・状態・テスト設計。", "Supabase Realtime, Storage, Postgres와 Vitest를 활용한 데이터·상태·테스트 설계입니다.", "Demonstrates Supabase Realtime, Storage, Postgres, and Vitest-backed state and data design."),
    technologies: ["React", "TypeScript", "Supabase", "Postgres", "Vitest"],
    links: [{ label: l("GitHub", "GitHub", "GitHub"), href: "https://github.com/zxcc9867/reailtime-guestbook", kind: "source" }],
  },
  {
    slug: "case-study",
    visibility: "lab",
    title: "CaseStudy",
    description: l("AIケース面接を練習する対話型プロダクト。", "AI 케이스 면접을 연습하는 대화형 제품입니다.", "An interactive product for practicing AI case interviews."),
    evidence: l("Next.jsとOpenAIを使ったAIプロダクト探索。テストと公開デモを補強中のためAI Labとして掲載。", "Next.js와 OpenAI 기반 AI 제품 탐색 프로젝트로 테스트와 공개 데모를 보강 중이라 AI Lab으로 표시합니다.", "An AI product exploration with Next.js and OpenAI, labeled AI Lab while tests and a public demo are strengthened."),
    technologies: ["Next.js", "TypeScript", "OpenAI"],
    links: [{ label: l("GitHub", "GitHub", "GitHub"), href: "https://github.com/zxcc9867/CaseStudy", kind: "source" }],
  },
  {
    slug: "diary-app",
    visibility: "public",
    title: "Diary App",
    description: l("実利用者へのヒアリングから設計した感情記録アプリ。", "실사용자 인터뷰에서 출발한 감정 기록 앱입니다.", "An emotion journal shaped by direct interviews with a real user."),
    evidence: l("感情アイコン、日付ソート、誤操作を防ぐ確認UIなど、要求発見からUX実装までを示す。", "감정 아이콘, 날짜 정렬, 실수 방지 확인 UI로 요구 발견부터 UX 구현까지 보여줍니다.", "Shows discovery-to-UX delivery through emotion icons, date ordering, and mistake-prevention flows."),
    technologies: ["React", "JavaScript", "Vite", "Vercel"],
    links: [
      { label: l("GitHub", "GitHub", "GitHub"), href: "https://github.com/zxcc9867/Diary_App", kind: "source" },
      { label: l("Live", "Live", "Live"), href: "https://emotion-project-xi.vercel.app/", kind: "demo" },
    ],
  },
];

export const career = [
  {
    period: "2025.06 — Present",
    title: l("クラウドエンジニアリング部", "클라우드 엔지니어링 부서", "Cloud Engineering"),
    company: "株式会社マイナビ",
    detail: l("AWS Bedrockを用いたコスト最適化AIエージェントを企画・設計・実装。", "AWS Bedrock 기반 비용 최적화 AI 에이전트를 기획·설계·구현했습니다.", "Framing, designing, and implementing an AWS Bedrock cost-optimization agent."),
  },
  {
    period: "2024.07 — 2025.03",
    title: l("業務自動化・クラウドガバナンス", "업무 자동화·클라우드 거버넌스", "Workflow Automation & Cloud Governance"),
    company: "株式会社マイナビ",
    detail: l("SSO権限申請、WAF通知、Sandbox発行をサーバーレスで自動化。", "SSO 권한 신청, WAF 알림, Sandbox 발급을 서버리스로 자동화했습니다.", "Automated SSO access, WAF notifications, and sandbox provisioning with serverless workflows."),
  },
  {
    period: "2023.12 — 2024.03",
    title: l("AWS Sandbox基盤", "AWS Sandbox 기반", "AWS Sandbox Foundation"),
    company: "株式会社マイナビ",
    detail: l("ドキュメント不足の既存環境を解析し、予算ガードレールと自動停止を実装。", "문서가 부족한 기존 환경을 분석하고 예산 가드레일과 자동 중지를 구현했습니다.", "Reverse-engineered an under-documented environment and implemented budget guardrails and automated shutdown."),
  },
  {
    period: "2023.04 — 2023.08",
    title: l("新入社員研修", "신입사원 연수", "Graduate Training"),
    company: "株式会社マイナビ",
    detail: l("2023年新卒入社。クラウドエンジニアとしてキャリアを開始。", "2023년 신입 입사 후 클라우드 엔지니어로 커리어를 시작했습니다.", "Joined as a 2023 graduate and began a career in cloud engineering."),
  },
];

export const capabilities = [
  { title: "Cloud", items: ["AWS Organizations", "Identity Center", "Lambda", "Step Functions", "CDK / CloudFormation", "CloudWatch"] },
  { title: "AI", items: ["AWS Bedrock", "Strands Agents", "LangChain", "Tool Calling", "Prompt Guardrails", "Session Design"] },
  { title: "Full-stack", items: ["Next.js", "React", "TypeScript", "Python", "Supabase", "Postgres"] },
  { title: "Delivery", items: ["Discovery", "Technical Scoping", "pytest / moto", "CI/CD", "Operational UX", "Slack Automation"] },
];

export const certifications: Certification[] = [
  { name: "AWS Certified Solutions Architect – Associate", issued: "2023.11", issuer: "AWS" },
  { name: "AWS Certified Security – Specialty", issued: "2024.04", issuer: "AWS" },
  { name: "AWS Certified Solutions Architect – Professional", issued: "2024.06", issuer: "AWS" },
  { name: "Professional Cloud Architect", issued: "2024.07", issuer: "Google Cloud" },
];

export const languages = [
  { name: l("韓国語", "한국어", "Korean"), level: l("母語", "모국어", "Native") },
  { name: l("日本語", "일본어", "Japanese"), level: l("JLPT N1", "JLPT N1", "JLPT N1") },
  { name: l("英語", "영어", "English"), level: l("TOEIC 850", "TOEIC 850", "TOEIC 850") },
];

export const visibilityLabels: Record<ProjectVisibility, LocalizedText> = {
  public: l("Public", "Public", "Public"),
  private: l("Private · Sanitized", "Private · Sanitized", "Private · Sanitized"),
  "professional-sanitized": l("Professional · Sanitized", "Professional · Sanitized", "Professional · Sanitized"),
  lab: l("AI Lab", "AI Lab", "AI Lab"),
};

export function getAchievement(slug: string) {
  return achievements.find((achievement) => achievement.slug === slug);
}
