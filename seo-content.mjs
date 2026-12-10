const section = (id, title, content) => `<section class="section process" id="${id}"><h2>${title}</h2><div class="steps">${content}</div></section>`;
const article = (title, content) => `<article><h3>${title}</h3>${content}</article>`;

export const home = {
  zh: section('development-capabilities', '从业务场景到技术架构', [
    article('前端、后端与业务系统一起规划', '<p>JSweb3 面向需要从零搭建产品或升级现有系统的团队，提供前端、后端和接口集成开发。企业官网通常以内容发现和客户询盘为主，适合使用可抓取的静态页面配合独立的表单接口。需要登录、角色权限或操作记录的产品，则应先梳理数据模型、后台流程和接口边界。移动应用、小程序与网站并行时，可以共用账号与业务接口，并分别设计适合各端的导航和交互。</p>'),
    article('Web3 应用怎样组织链上和链下流程', '<p>以面向已有社区的 DApp 为例，访客可以先浏览公开内容，再连接钱包查看个人状态。界面在签名前展示网络、合约及操作目的，并分别处理拒签、交易待确认和失败等状态。后端可按需要索引链上事件，供页面查询历史记录或生成报表。资产和链上权限由合约及用户钱包处理，业务接口可承担链下资料、查询缓存和运营后台。具体范围可以从<a href="./services/#dapp">钱包连接与 DApp 开发</a>开始讨论。</p>'),
    article('按阶段验收，交付后可继续维护', '<p>我们先与项目方确认首期目标、已有技术资产和上线限制，再用原型梳理关键页面及异常分支。实施阶段可以按可验证的业务流程拆分里程碑，例如先验证多语言官网的询盘链路，再接入客户管理系统。验收时对照原型、权限清单和关键状态逐项核查，并根据约定整理部署步骤、接口说明和运维交接资料。已有系统的团队可以从<a href="./services/#integration">系统与 API 集成</a>评估切入，降低同时改造多个环节的风险。</p>'),
  ].join('')) + section('development-faq', '定制开发常见问题', [
    article('只有想法，没有原型，可以开始吗？', '<p>可以。先说明目标用户、现有做法以及最希望解决的问题。若有多个功能设想，可以按业务价值、实现依赖和上线期限排出首期范围。原型适合在投入开发前验证主要操作路径，并明确哪些内容延后到下一轮。</p>'),
    article('品牌官网和业务后台可以分别上线吗？', '<p>可以根据依赖拆分。官网可先发布品牌内容、主要服务与询盘入口；账号、数据看板或外部接口接入可根据接口权限和数据准备进度另行验收。若需要中英文同步上线，建议提前约定文案负责人和不同语言页面的维护方式。</p>'),
    article('怎样准备首次项目沟通？', '<p>建议带上使用场景、参考页面、现有系统和期望交付时间。涉及钱包、支付、用户隐私或已有接口权限时，可以先提供公开文档和脱敏示例，帮助判断依赖与测试范围。更多准备事项见<a href="./contact/#project-assessment">定制开发项目咨询与技术评估</a>。</p>'),
  ].join('')),
  en: section('web3-and-full-stack-development', 'Web3 and full-stack development', [
    article('Wallet connections and on-chain interfaces', '<p>Plan wallet connection, network selection, signing prompts and transaction status as part of the user journey. Explore <a href="./services/#dapp">Web3 and DApp development</a> for on-chain product interfaces.</p>'),
    article('Responsive sites and business APIs', '<p>Build bilingual pages around search and enquiries, or connect an existing product to a content platform, internal tool or third-party API. See <a href="./services/#web">responsive web development</a> and <a href="./services/#integration">systems and API integration</a>.</p>'),
    article('Discuss your development brief', '<p>Share your target market, release goals and technical constraints through <a href="./contact/#project-assessment">project scoping and technical assessment</a>.</p>'),
  ].join('')),
};

export const services = section('service-deliverables', '开发范围与交付物', [
  article('APP 定制开发', '<p>适合需要账号、内容、消息或现场操作的移动产品。评估 iOS 与 Android 的设备能力、系统权限和发布渠道，再决定采用原生或跨平台方案。可约定交付应用源码、测试构建、核心流程验收清单和上架准备资料。</p>'),
  article('网站与 H5 开发', '<p>适用于营销落地页、活动报名、移动端内容和面向不同地区的双语站点。根据交互复杂度选择静态页面或需要接口的应用，并提前核对表单、分析、内容维护和移动端性能要求。交付可包含页面模板、资源清单和部署说明。</p>'),
  article('企业官网建设', '<p>从产品、案例、品牌资料与询盘路径出发规划栏目。需要频繁更新的团队可评估内容管理方式和编辑权限。有多语言要求时，为各语言保留独立网址，并在交付验收中核对标题、摘要、语言互链和站点地图。</p>'),
  article('微信小程序定制开发', '<p>适合微信内的预约、会员和业务查询。先确认主体资质、登录方式、审核材料以及现有会员数据能否复用，再验证关键场景的设备兼容性。交付范围可包括小程序源码、后台接口说明、测试清单及提审准备资料。</p>'),
  article('Web3 与 DApp 开发', '<p>适合钱包连接、合约交互、链上状态查询等场景。选型会考虑目标网络、钱包覆盖、节点依赖和签名流程。交付可包括前端源码、合约接口配置说明和测试网验收记录。合约开发、审计及主网上线范围需单独确认。</p>'),
  article('系统与 API 集成', '<p>适合连接客户管理、表单通知或现有业务后台。技术评估会检查数据格式、认证方式、限流条件与同步频率，并约定如何处理重试和异常记录。可交付字段映射、接口文档、环境配置说明和关键数据流的验收用例。</p>'),
].join('')) + section('delivery-process', '技术选型与项目验收', [
  article('先明确业务约束', '<p>项目启动时梳理上线目标、团队维护能力、已有平台和预算。对于依赖外部接口或设备能力的功能，可先用小范围验证确认可行性，再决定首期功能与实施顺序。</p>'),
  article('按可验收流程实施', '<p>设计阶段确认操作路径和异常状态，开发阶段按约定环境演示关键功能，上线前核对数据、权限和部署依赖。验收后按合同范围交接源码、文档与账号归属，并约定后续支持。</p>'),
  article('提交技术评估所需材料', '<p>若服务范围横跨多个端，建议在<a href="../contact/#project-assessment">项目咨询与技术评估</a>中说明各端面向的用户、是否共用账号及已有接口情况，以便一起规划系统边界和上线顺序。</p>'),
].join(''));

export const contact = {
  zh: section('project-assessment', '项目咨询与技术评估流程', [
    article('提交后如何跟进？', '<p>填写项目目标、联系方式与主要需求。表单显示需求编号时，表示提交已保存，可以保留编号用于后续沟通。若上线日期临近，请在描述开头注明硬性期限，也可以通过本页即时沟通渠道补充编号和期望联系时间。首次人工回复时间取决于咨询量和时区，会在建立联系后确认下一次沟通的时间。</p>'),
    article('评估前准备哪些资料？', '<ul><li>说明目标用户、主要地区与使用场景，并列出首期必须实现的功能。</li><li>列出需覆盖的平台，例如企业官网、移动应用、微信小程序或支持指定网络的 DApp。</li><li>附上可以共享的产品原型、品牌资料或参考网址，并说明哪些流程需要保留。</li><li>告知已经使用的后台、接口与第三方服务，提供公开文档或脱敏样本。</li><li>说明期望上线时间、预算范围、验收负责人和便利的沟通时段。</li></ul>'),
    article('技术评估会确认什么？', '<p>首次沟通会澄清业务目标、用户流程和项目边界。若涉及现有系统，会先核对数据归属、接口授权和更换风险；若需要链上操作，则会确认网络、钱包、合约接口和测试环境。明确依赖后，再讨论首期范围、里程碑、报价与验收方式。若需要先比较方向，可以查看<a href="../services/#dapp">Web3 与 DApp 开发</a>或<a href="../services/#integration">系统与 API 集成</a>的典型范围。</p>'),
  ].join('')) + section('contact-faq', '合作咨询常见问题', [
    article('还没有完整需求文档，可以咨询吗？', '<p>可以。先用几句话描述现有问题、目标用户和预期变化。如果手上只有参考产品，可说明希望借鉴的流程及需要独立设计的部分。沟通时会一起明确哪些信息决定技术选型，哪些细节可以在原型阶段补齐。</p>'),
    article('如何沟通预算、周期与变更？', '<p>报价和排期与首期功能、外部平台依赖、测试覆盖和交付方式有关。可以先说明预算范围和不可变的时间节点。开发开始后如需调整需求，双方先评估对费用、进度及验收的影响，再确认变更范围。</p>'),
    article('能否接手已有网站或项目？', '<p>可以先提供可共享的技术栈、现有问题、维护文档和期望交接方式。对于线上仍在运行的项目，也请说明可接受的维护窗口和回退要求。源码或访问权限可在双方约定后通过合适渠道提供。</p>'),
    article('跨时区团队怎样安排沟通？', '<p>请注明所在时区、首选语言和便于沟通的时间段。可通过文字先确认需求和待决事项，再安排会议讨论复杂流程。需要多人审批时，建议指定确认人，并在每个里程碑记录决定和待补充资料。</p>'),
  ].join('')),
  en: section('project-assessment', 'How we scope your development project', [
    article('Send a brief and agree on a time to talk', '<p>Tell us what you want to build, who will use it, and what needs to be ready for launch. The form shows a request ID once your brief has been saved. Keep that ID if you follow up through a chat channel or want to add context. If a release date is fixed, include it near the start of your brief. Human response times vary with availability and time zone, so include the best hours to reach you and we can agree on a time for the next conversation.</p>'),
    article('What to include in your project brief', '<ul><li>Describe your users, target markets, and the problem they need to solve.</li><li>List the platforms and the workflows that must work on day one. Clear priorities help when the schedule or budget is fixed.</li><li>Share accessible links to mock-ups, reference websites, or public documentation, and describe what you want to keep from any existing product.</li><li>Identify the systems we would need to integrate, such as a CRM, content platform, or wallet provider. Redacted examples are enough for an initial discussion.</li><li>Include a target launch date, an indicative budget if available, and the person or team who can approve milestones.</li></ul>'),
    article('What happens during technical assessment?', '<p>We walk through the core user journey, check external dependencies, and identify decisions that affect the first release. A bilingual site may need a content owner for each language. A wallet-based product may need an agreed network, contract interface, and test environment. An integration may need a sample payload and confirmation that the required permissions are available. For examples of typical scope, see <a href="../services/#dapp">Web3 and DApp development</a> and <a href="../services/#integration">systems and API integration</a>. Once scope and dependencies are clear, we can discuss milestones, the estimate, acceptance criteria, and what you need for handover.</p>'),
  ].join('')) + section('contact-faq', 'Questions before getting started', [
    article('Do I need a finished specification?', '<p>A short description and a few examples are enough to start. Explain the current process and where users get stuck. We can use that information to identify what needs a prototype, which assumptions need checking, and where you already have enough detail to move forward.</p>'),
    article('Can you work with a live product?', '<p>Yes. Start with a summary of the current architecture, the changes you need, and any release constraints. A working demo or public documentation can help us understand the scope. Arrange access separately after agreeing on what the assessment requires. For critical workflows, include your rollback and maintenance requirements early.</p>'),
    article('How do you work across time zones?', '<p>Share your time zone, preferred language, and a couple of windows that suit your team. We can collect requirements and decisions in writing, then schedule a call when a technical walkthrough would be faster. If multiple people approve changes, name a point of contact who can consolidate feedback and sign off on milestones.</p>'),
    article('When can I get a quote and a date?', '<p>An estimate is more useful once the first release, integrations, and handover needs are agreed. Let us know about any fixed event or launch date. We can then discuss which outcomes fit that date and which can be delivered in a later phase.</p>'),
  ].join('')),
};
