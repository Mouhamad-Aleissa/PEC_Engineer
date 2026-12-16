/* =========================================================================
   PEC ENGINEERING PORTAL - SHARED DATA & STORAGE ENGINE (shared-data.js)
   يربط هذا الملف بين الصفحة الرئيسية للموقع (index.html) ولوحة التحكم (admin.html)
   عبر LocalStorage مع إمكانية التصدير والاستيراد بصيغة JSON وتوليد كود HTML/JS جاهز.
   ========================================================================= */

const PEC_STORAGE_KEY = "PEC_ENGINEERING_PORTAL_DATA_V1";

const DEFAULT_PEC_DATA = {
  siteImages: {
    home: {
      welcome_slide_1_left: "images/home/welcome_standards.jpg",
      welcome_slide_2_left: "images/home/welcome_alliance.jpg",
      corporate_profile_card: "images/home/corporate_profile.jpg"
    },
    contact: {
      cover_banner: "images/contact/contact_headquarters.jpg"
    },
    experts: {
      dr_nabil_ades: "images/experts/expert_nabil_ades.jpg",
      dr_rami: "images/experts/expert_rami.jpg"
    },
    core_services: {
      page_hero_banner: "images/core/core_main_banner.jpg"
    }
  },
  welcomeSlides: [
    {
      leftImg: "images/home/welcome_standards.jpg",
      leftTitle: { en: "OUR STANDARDS", ar: "معاييرنا الهندسية" },
      leftText: {
        en: "Engineering methodologies, software packages, and technical specifications applied in our projects adhere to European and international standards—combining international consulting expertise with certified local execution.",
        ar: "تلتزم المنهجيات الهندسية والحزم البرمجية والمواصفات الفنية المطبقة في مشاريعنا بالمعايير الأوروبية والدولية، حيث تجمع بين الخبرة الاستشارية العالمية والتنفيذ المحلي المعتمد."
      },
      rightTitleHtml: {
        en: '<span class="white-lead">WELCOME TO</span> <span class="silver-word">PEC</span> <span class="silver-word">ENGINEERING</span>',
        ar: '<span class="white-lead">مرحباً بكم في</span> <span class="silver-word">PEC</span> <span class="silver-word">للهندسة</span>'
      },
      p1: {
        en: "PEC – Planning, Engineering & Consulting was established in Aleppo by senior university professors and consultant engineers to deliver comprehensive engineering services capable of meeting international quality and safety benchmarks.",
        ar: "تأسست شركة PEC – للتخطيط والهندسة والاستشارات في حلب على يد نخبة من أساتذة الجامعات والمهندسين الاستشاريين لتقديم خدمات هندسية متكاملة تلبي أرقى معايير الجودة والسلامة الدولية."
      },
      p2: {
        en: "PEC executes water treatment plants, urban pumping stations, structural retrofitting, and BIM-coordinated developments—earning the trust of international agencies and institutional clients as a mark of engineering quality.",
        ar: "تنفذ PEC مشاريع محطات معالجة المياه، ومحطات الضخ الحضرية، والتدعيم الإنشائي، والمشاريع المنسقة بتقنية BIM، مما أكسبها ثقة المنظمات الدولية والجهات المؤسساتية كعلامة للجودة الهندسية."
      }
    },
    {
      leftImg: "images/home/welcome_alliance.jpg",
      leftTitle: { en: "OUR ALLIANCE", ar: "تحالفاتنا وشراكاتنا" },
      leftText: {
        en: "In partnership with ECGroup and international partners, we deliver full-lifecycle consultancy, FIDIC contract management, and large-scale infrastructure rehabilitation.",
        ar: "بالشراكة مع ECGroup وشركائنا الدوليين، نقدم استشارات شاملة لكافة مراحل المشروع، وإدارة عقود فيديك (FIDIC)، وإعادة تأهيل البنى التحتية الكبرى."
      },
      rightTitleHtml: {
        en: '<span class="silver-word">PEC</span> <span class="silver-word">ENGINEERING</span> <span class="white-lead">EXCELLENCE</span>',
        ar: '<span class="silver-word">PEC</span> <span class="silver-word">للهندسة</span> <span class="white-lead">والتميز</span>'
      },
      p1: {
        en: "PEC has partnered with leading humanitarian and development organizations including UNICEF, ICRC, and Action Against Hunger to restore vital water and sanitation systems.",
        ar: "تعاونت PEC مع أبرز المنظمات الإنسانية والتنموية الدولية بما في ذلك اليونيسف (UNICEF) واللجنة الدولية للصليب الأحمر (ICRC) ومنظمة العمل ضد الجوع لإعادة تأهيل منظومات المياه والصرف الصحي الحيوية."
      },
      p2: {
        en: "From RTK drone topographic surveys and geotechnical profiling to architectural, structural, MEP design, and site supervision, our multidisciplinary teams ensure single-point accountability from concept to handover.",
        ar: "بدءاً من المسح الطبوغرافي بالدرون والدراسات الجيوتقنية، وصولاً إلى التصميم المعماري والإنشائي والكهروميكانيكي والإشراف الميداني، تضمن فرقنا متعددة التخصصات مسؤولية موحدة من الفكرة وحتى التسليم."
      }
    }
  ],
  experts: [
    {
      id: "exp_ades",
      name: { en: "Dr.-Eng. Nabil ADES", ar: "د. م. نبيل عدس" },
      role: {
        en: "Civil Engineer, Structural & Construction Management Expert",
        ar: "مهندس مدني، خبير الهندسة الإنشائية وإدارة التشييد"
      },
      email: "nades@pec-engineering.com",
      location: { en: "Aleppo, Syria", ar: "حلب، سوريا" },
      photo: "images/experts/expert_nabil_ades.jpg",
      bio: {
        en: [
          "Dr. Nabil is a graduate of the Civil Engineering Faculty at Aleppo University, Aleppo, Syria, and holds a Master’s and a PhD from Strathclyde University, Glasgow, Scotland, U.K., with a specialty related to Computer Aided Structural Design.",
          "Dr. Nabil has extensive experience in designing, writing and utilizing structural engineering computer software packages (CASD). Experience also includes structural consultation to large projects. He held several high positions in Aleppo University including: The University Vice President for Academic Affairs, and The Head of the Department of Engineering & Construction Management, Faculty of Civil Engineering.",
          "In addition to his positions at Aleppo University, Dr. Nabil served as a structural engineering consultant in the General Company for Engineering & Consulting, Northern & Eastern region branch, Aleppo, Syria, and served also as a Member of the Board of Directors and the Head of the Administrative Committee (Aleppo Branch) of the Syrian Computer Society (SCS).",
          "All these high administrative positions coupled with superior knowledge of structural engineering make Dr. Nabil targeted by several local and international firms for multi-level consultations. Dr. Nabil is one of the founders of the ECGroup and assumes the position of the main senior director in charge of projects progress supervision and all high-tech related matters.",
          "He is currently a professor at Aleppo University and is registered as a Consultant Engineer in the Syrian Order of Engineers – Aleppo Branch, Aleppo – Syria."
        ],
        ar: [
          "الدكتور نبيل خريج كلية الهندسة المدنية بجامعة حلب، ويحمل درجتي الماجستير والدكتوراه من جامعة ستراثكلايد في غلاسكو، اسكتلندا، المملكة المتحدة، في تخصص التصميم الإنشائي بمساعدة الحاسوب.",
          "يمتلك الدكتور نبيل خبرة واسعة في تصميم وبرمجة واستخدام الحزم البرمجية للهندسة الإنشائية (CASD)، بالإضافة إلى تقديم الاستشارات الإنشائية للمشاريع الكبرى. شغل عدة مناصب رفيعة في جامعة حلب منها نائب رئيس الجامعة للشؤون العلمية، ورئيس قسم الهندسة وإدارة التشييد في كلية الهندسة المدنية.",
          "إلى جانب مناصبه الأكاديمية، عمل مستشاراً للهندسة الإنشائية في الشركة العامة للدراسات والاستشارات الفنية (فرع المنطقة الشمالية والشرقية بحلب)، وعضو مجلس إدارة ورئيس اللجنة الإدارية لفرع الجمعية العلمية السورية للمعلوماتية بحلب.",
          "أهّلته هذه المناصب القيادية والخبرة الإنشائية المتقدمة ليكون مرجعاً استشارياً للعديد من الشركات المحلية والدولية. وهو أحد مؤسسي مجموعة ECGroup ويتولى منصب المدير العام الرئيسي المشرف على سير المشاريع والتقنيات الهندسية المتقدمة.",
          "يشغل حالياً منصب أستاذ في جامعة حلب، وهو مسجل بصفة مهندس استشاري في نقابة المهندسين السوريين – فرع حلب."
        ]
      }
    },
    {
      id: "exp_Rami",
      name: { en: "Dr.-Eng. Rami", ar: "د. م. رامي" },
      role: {
        en: "Ph.D. in Construction Management & Engineering Economy | Projects Director",
        ar: "دكتوراه في إدارة التشييد والاقتصاد الهندسي | مدير المشاريع"
      },
      email: "Rami@pec-engineering.com",
      location: { en: "Aleppo, Syria", ar: "حلب، سوريا" },
      photo: "images/experts/expert_rami.jpg",
      bio: {
        en: [
          "Dr. Rami is a civil engineer who graduated from the Civil Engineering Faculty at Aleppo University, Aleppo, Syria. After graduation, Dr. Rami worked as an engineer in the Governmental Housing Establishment in Aleppo. He also worked as a teaching assistant in the Civil Engineering Faculty at Aleppo University.",
          "Dr. Rami obtained a Ph.D. in the field of “Economy and Engineering Management” from the University of Dresden, Germany. He then worked as a Resident Engineer with Buero Helbig Consulting Engineers in Dresden, Germany and then relocated to Aleppo – Syria to start his private consulting work.",
          "Dr. Rami accumulated valuable experience in the construction management field. His experience also included FIDIC contracts, value engineering studies, multi-discipline project management, resources management, feasibility studies (cost analysis), and tenders evaluations (quality and financial bids).",
          "Dr. Rami joined ECGroup as a partner and since then he assumes all responsibilities related to preparation and monitoring of annual budgets, construction and maintenance planning, preparation of tender documents, bids assessment, project management and coordination and appointment of supervision teams.",
          "Currently Dr. Rami is an Expert Arbitration Engineer in the Aleppo Court, a professor at Aleppo University and is registered as a Consultant Engineer in the Syrian Order of Engineers – Aleppo Branch, Aleppo – Syria."
        ],
        ar: [
          "الدكتور رامي مهندس مدني تخرج من كلية الهندسة المدنية في جامعة حلب. عمل بعد تخرجه مهندساً في المؤسسة العامة للإسكان بحلب، ومعيداً في كلية الهندسة المدنية بجامعة حلب.",
          "حصل على درجة الدكتوراه في مجال «الاقتصاد والإدارة الهندسية» من جامعة دريسدن في ألمانيا، وعمل مهندساً مقيماً لدى مكتب Helbig للاستشارات الهندسية في دريسدن قبل عودته إلى حلب لتأسيس عمله الاستشاري.",
          "راكم خبرة واسعة في إدارة التشييد، وعقود فيديك (FIDIC)، ودراسات الهندسة القيمية، وإدارة المشاريع متعددة التخصصات، وإدارة الموارد، ودراسات الجدوى وتحليل التكاليف، وتقييم العطاءات الفنية والمالية.",
          "انضم كشريك في مجموعة ECGroup ويتولى مسؤوليات إعداد ومراقبة الميزانيات السنوية، وتخطيط البناء والصيانة، وإعداد وثائق المناقصات، وتقييم العروض، وإدارة المشاريع وتعيين فرق الإشراف.",
          "يشغل حالياً صفة مهندس خبير محكّم لدى محاكم حلب، وأستاذ في جامعة حلب، ومهندس استشاري مسجل في نقابة المهندسين السوريين – فرع حلب."
        ]
      }
    }
  ],
  coreServices: {
    title: { en: "Core Services", ar: "الخدمات الأساسية" },
    heroCaption: {
      en: "Comprehensive surveying, multidisciplinary design, tender documentation & BIM coordination",
      ar: "مسح طبوغرافي شامل، تصميم متعدد التخصصات، وثائق مناقصات وتنسيق BIM"
    },
    heroImage: "images/core/core_main_banner.jpg",
    services: [
      {
        id: "core_drone",
        number: "01",
        category: "surveys",
        hasSubPage: true,
        icon: "fa-satellite",
        title: {
          en: "Topographic Surveying Using Drone-Based Digital Imaging",
          ar: "المسح الطبوغرافي باستخدام التصوير الرقمي بالطائرات المسيرة (الدرون)"
        },
        image: "images/core/srv_01_drone.jpg",
        description: {
          en: "PEC provides topographic surveying services using aerial digital imaging with unmanned aerial vehicles (drones), offering a modern, fast, and high-accuracy solution that complements or replaces conventional surveying methods in many projects.",
          ar: "تقدم PEC خدمات المسح الطبوغرافي عبر التصوير الجوي الرقمي باستخدام الطائرات المسيرة (الدرون)، مما يوفر حلاً حديثاً وسريعاً وعالي الدقة يكمل أو يحل محل طرق المسح التقليدية في المشاريع الهندسية."
        },
        meta: {
          en: { Deliverables: "DSM/DTM, Contour Maps, Orthophotos, 3D Models, DXF/DWG/Shapefile/GeoTIFF" },
          ar: { "المخرجات الفنية": "نماذج الارتفاع الرقمية DSM/DTM، خرائط كنتورية، صور جوية مصححة، نماذج ثلاثية الأبعاد، ملفات CAD/GIS" }
        },
        content: {
          en: `<p>PEC provides topographic surveying services using aerial digital imaging with unmanned aerial vehicles (drones), offering a modern, fast, and high-accuracy solution that complements or replaces conventional surveying methods in many projects. The service includes flight planning, aerial data acquisition, ground control point (GCP) establishment and georeferencing, and advanced photogrammetric processing to produce accurate topographic outputs suitable for engineering use.</p><p>Deliverables include colored point clouds, digital surface and terrain models (DSM/DTM), contour maps, topographic maps, orthophotos, 3D models, cut-and-fill volume calculations, longitudinal and cross sections, and CAD/GIS-ready files such as DXF, DWG, Shapefile, and GeoTIFF.</p><p>Key advantages include rapid coverage of large areas, reduced costs, centimeter-level accuracy under suitable conditions, improved field safety, comprehensive visual documentation, and repeatable surveys for monitoring and updating. The service supports sectors such as roads and bridges, infrastructure, urban planning, dams, mining and quarries, agriculture, and environmental projects.</p><p>With these capabilities, the company offers an integrated topographic surveying package from data acquisition to the delivery of engineering outputs, in compliance with project requirements, surveying standards, and local permits.</p>`,
          ar: `<p>تقدم شركة PEC خدمات المسح الطبوغرافي باستخدام التصوير الجوي الرقمي عبر الطائرات المسيرة (الدرون)، مما يوفر حلاً عصرياً وسريعاً وعالي الدقة للمشاريع الهندسية. تشمل الخدمة تخطيط مسارات الطيران، التقاط البيانات الجوية، تثبيت نقاط التحكم الأرضية (GCP) والربط الجغرافي، والمعالجة المساحية التصويرية المتقدمة لإنتاج مخرجات طبوغرافية دقيقة.</p><p>تشمل المخرجات السحب النقطية الملونة، ونماذج السطح والتضاريس الرقمية (DSM/DTM)، والخرائط الكنتورية والطبوغرافية، والصور الجوية المصححة (Orthophotos)، والنماذج ثلاثية الأبعاد، وحساب كميات الحفر والردم، والمقاطع الطولية والعرضية بصيغ DXF و DWG و Shapefile و GeoTIFF.</p><p>تتميز هذه التقنية بالتغطية السريعة للمساحات الواسعة، وتقليل التكاليف، والدقة السنتيمترية، ورفع مستوى السلامة الميدانية، وتخدم قطاعات الطرق والجسور، البنى التحتية، التخطيط العمراني، السدود، المقالع، والمشاريع البيئية.</p>`
        }
      },
      {
        id: "core_geotech",
        number: "02",
        category: "surveys",
        hasSubPage: true,
        icon: "fa-layer-group",
        title: {
          en: "Geotechnical and Geophysical Survey Capabilities",
          ar: "قدرات المسح الجيوتقني والجيوفيزيائي"
        },
        image: "images/core/srv_02_geotech.jpg",
        description: {
          en: "PEC provides integrated geotechnical and geophysical survey services to consulting firms, combining deep local experience in Syria with proven international experience in applying global standards and best engineering practices.",
          ar: "تقدم PEC خدمات المسح الجيوتقني والجيوفيزيائي المتكاملة للمكاتب الاستشارية، جامعةً بين الخبرة المحلية العميقة في سوريا والخبرة الدولية المعتمدة في تطبيق المواصفات العالمية."
        },
        meta: {
          en: { Experience: "Local and International Experience", Standards: "ASTM, BS, Eurocode, ISO" },
          ar: { "الخبرة": "خبرة محلية ودولية متكاملة", "المعايير": "ASTM, BS, Eurocode, ISO" }
        },
        content: {
          en: `<h3>Local and International Experience</h3><p>PEC provides integrated geotechnical and geophysical survey services to consulting firms, combining deep local experience in Syria with proven international experience in applying global standards and best engineering practices. Our team includes geotechnical engineers, geologists, geophysicists, laboratory technicians, and international experts, supported by partnerships with global engineering firms.</p><h3>1. Local Experience</h3><ul><li>Execution of geotechnical and geophysical surveys in accordance with local codes and regulations in Syria.</li><li>Strong understanding of local soil, rock, groundwater, and geological conditions.</li><li>Coordination with municipal and regulatory authorities, permits, and safety procedures.</li><li>Local project record in roads, bridges, tunnels, ports, airports, high-rise buildings, and residential and industrial complexes.</li></ul><h3>2. International Experience</h3><ul><li>Application of international standards: ASTM, BS, Eurocode, ISO, and others.</li><li>Collaboration with global consultants and contractors on major infrastructure projects.</li><li>Engagement of international experts for technical review and geotechnical risk assessment.</li></ul><h3>3. Core Services</h3><ul><li>Borehole drilling and disturbed/undisturbed sampling.</li><li>In-situ testing: SPT, CPT, Plate Load, Vane Shear, and permeability tests.</li><li>Geophysical surveys: seismic refraction, MASW, electrical resistivity, and GPR.</li><li>Laboratory testing: classification, consolidation, shear, compaction, CBR, and chemical analyses.</li><li>Analysis of stability, settlement, bearing capacity, and seismic response.</li></ul>`,
          ar: `<h3>الخبرة المحلية والدولية</h3><p>تقدم PEC خدمات المسح الجيوتقني والجيوفيزيائي المتكاملة، جامعةً بين المعرفة العميقة بطبيعة التربة والجيولوجيا في سوريا وتطبيق المعايير الهندسية العالمية. يضم فريقنا مهندسين جيوتقنيين، جيولوجيين، جيوفيزيائيين، وفنيي مختبرات مدعومين بشراكات دولية.</p><h3>1. الخبرة المحلية</h3><ul><li>تنفيذ السبر الجيوتقني والجيوفيزيائي وفق الكودات والأنظمة المحلية في سوريا.</li><li>فهم دقيق لخصائص التربة والصخور والمياه الجوفية المحلية.</li><li>سجل حافل في مشاريع الطرق والجسور والأنفاق والمباني العالية والمجمعات الصناعية والسكنية.</li></ul><h3>2. الخبرة الدولية</h3><ul><li>تطبيق المواصفات القياسية العالمية: ASTM و BS و Eurocode و ISO.</li><li>التعاون مع استشاريين ومقاولين دوليين في مشاريع البنى التحتية الكبرى.</li></ul><h3>3. الخدمات الأساسية في هذا المجال</h3><ul><li>حفر السبر وأخذ العينات المقلقلة وغير المقلقلة.</li><li>الاختبارات الحقلية: SPT و CPT وتحميل الصفيحة والقص المروحي والنفاذية.</li><li>المسوحات الجيوفيزيائية: الانكسار السيزمي، MASW، المقاومة الكهربائية، والرادار الأرضي GPR.</li><li>الاختبارات المخبرية وتحليل الاستقرار والهبوط وقدرة التحمل والاستجابة الزلزالية.</li></ul>`
        }
      },
      {
        id: "core_arch_mep",
        number: "03",
        category: "design",
        hasSubPage: false,
        icon: "fa-compass-drafting",
        title: {
          en: "Architectural, Structural & MEP Design",
          ar: "التصميم المعماري والإنشائي والكهروميكانيكي (MEP)"
        },
        image: "images/core/srv_03_arch_mep.jpg",
        description: {
          en: "Integrated multidisciplinary engineering design covering architectural planning, seismic-resistant structural engineering, and complete MEP systems tailored to international codes and project budgets.",
          ar: "تصميم هندسي متكامل متعدد التخصصات يشمل التخطيط المعماري، والهندسة الإنشائية المقاومة للزلازل، وأنظمة الميكانيك والكهرباء والصرف (MEP) وفق الكودات العالمية."
        },
        meta: {
          en: { Disciplines: "Architectural, Structural, Mechanical, Electrical & Plumbing", Phase: "Concept to IFC" },
          ar: { "التخصصات": "معماري، إنشائي، ميكانيكي، كهربائي وصحي", "المراحل": "من الفكرة الأولية حتى المخططات التنفيذية" }
        },
        content: {
          en: "<p>Integrated multidisciplinary engineering design covering architectural planning, seismic-resistant structural engineering, and complete MEP systems tailored to international codes and project budgets.</p>",
          ar: "<p>تصميم هندسي متكامل متعدد التخصصات يشمل التخطيط المعماري، والهندسة الإنشائية المقاومة للزلازل، وأنظمة الميكانيك والكهرباء والصرف (MEP) وفق الكودات العالمية.</p>"
        }
      },
      {
        id: "core_tender_boq",
        number: "04",
        category: "design",
        hasSubPage: false,
        icon: "fa-file-invoice-dollar",
        title: {
          en: "Tender Documents & Bill of Quantities",
          ar: "وثائق المناقصات وجداول الكميات (BOQ)"
        },
        image: "images/core/srv_04_tender_boq.jpg",
        description: {
          en: "Preparation of complete tender packages, technical specifications, detailed Bills of Quantities (BOQ), and confidential engineer cost estimates to ensure transparent and competitive bidding.",
          ar: "إعداد ملفات المناقصات الكاملة، والمواصفات الفنية، وجداول الكميات التفصيلية (BOQ)، والكشوف التقديرية السرية لضمان منافسة شفافة ودقيقة."
        },
        meta: {
          en: { Standards: "FIDIC & International Procurement", Deliverables: "Technical Specs, BOQ, Cost Estimates" },
          ar: { "المعايير": "عقود FIDIC وإجراءات الشراء الدولية", "المخرجات": "المواصفات الفنية، جداول الكميات، تقدير التكاليف" }
        },
        content: {
          en: "<p>Preparation of complete tender packages, technical specifications, detailed Bills of Quantities (BOQ), and confidential engineer cost estimates to ensure transparent and competitive bidding.</p>",
          ar: "<p>إعداد ملفات المناقصات الكاملة، والمواصفات الفنية، وجداول الكميات التفصيلية (BOQ)، والكشوف التقديرية السرية لضمان منافسة شفافة ودقيقة.</p>"
        }
      },
      {
        id: "core_bim",
        number: "05",
        category: "design",
        hasSubPage: false,
        icon: "fa-cubes",
        title: {
          en: "BIM Design and Coordination",
          ar: "التصميم والتنسيق بنمذجة معلومات البناء (BIM)"
        },
        image: "images/core/srv_05_bim.jpg",
        description: {
          en: "Full Building Information Modeling (BIM) workflows including 3D multidisciplinary modeling, automated clash detection, 4D/5D scheduling and cost integration, and digital twin handover.",
          ar: "تطبيق سير عمل متكامل لنمذجة معلومات البناء (BIM) يشمل النمذجة ثلاثية الأبعاد، وكشف التعارضات الآلي، وربط الجدول الزمني والتكاليف (4D/5D)."
        },
        meta: {
          en: { Level: "LOD 300 - LOD 500", Tools: "Revit, Navisworks, Civil 3D" },
          ar: { "مستوى التفاصيل": "LOD 300 - LOD 500", "البرمجيات": "Revit, Navisworks, Civil 3D" }
        },
        content: {
          en: "<p>Full Building Information Modeling (BIM) workflows including 3D multidisciplinary modeling, automated clash detection, 4D/5D scheduling and cost integration, and digital twin handover.</p>",
          ar: "<p>تطبيق سير عمل متكامل لنمذجة معلومات البناء (BIM) يشمل النمذجة ثلاثية الأبعاد، وكشف التعارضات الآلي، وربط الجدول الزمني والتكاليف (4D/5D).</p>"
        }
      }
    ]
  },
  portfolio: [
    {
      id: "cat_water",
      title: { en: "Water Stations Rehabilitation Projects", ar: "مشاريع إعادة تأهيل محطات المياه" },
      heroCaption: {
        en: "Drinking water treatment & urban pumping stations restoration",
        ar: "إعادة تأهيل محطات معالجة مياه الشرب ومحطات الضخ الحضرية"
      },
      heroImage: "images/projects/water/cat_water_banner.jpg",
      items: [
        {
          id: "water_consultancy_aleppo",
          title: {
            en: "Engineering Consultancy Services to Implement Water & Sanitation Projects in Aleppo Governorate, Syria",
            ar: "خدمات الاستشارات الهندسية لتنفيذ مشاريع المياه والصرف الصحي في محافظة حلب، سوريا"
          },
          image: "images/projects/water/aleppo_consultancy_main.jpg",
          gallery: [
            "images/projects/water/aleppo_consultancy_01.jpg",
            "images/projects/water/aleppo_consultancy_02.jpg"
          ],
          meta: {
            en: { Client: "UNICEF", Location: "Aleppo Governorate, Syria" },
            ar: { "الجهة الممولة": "اليونيسف (UNICEF)", "الموقع": "محافظة حلب، سوريا" }
          },
          content: {
            en: `<p>PEC has worked in consultancy services for the restoration of basic water &amp; sanitation services and ensuring the continued functionality of the restored services in Syria, running in Aleppo city and in the rural area in the eastern part of Aleppo.</p><p>The scope of work of this project includes providing consultancy services for the following projects:</p><ul><li>Water network restoration in Az-Zibdiyeh, Marjeh, Al Kasleh, Karm Al Dadaa, Karm al Jazmati in Aleppo city-urban areas</li><li>Water network restoration in Maskaneh, DairHafer, Tal Aswad in Aleppo Eastern Rural</li><li>Pumping station and treatment plants restoration in Aleppo city – urban areas</li><li>Pumping station and treatment plants restoration in Aleppo Eastern Rural</li><li>Sewage network restoration in Az-zibdyeh, Marjeh, Al Kasleh, Karm Al Dadaa, Karm al Jazmati in Aleppo city-urban areas</li><li>Sewage network restoration in Jibreen, DayrHafir, Maskana in Aleppo Eastern Rural</li></ul>`,
            ar: `<p>عملت شركة PEC على تقديم الخدمات الاستشارية لإعادة تأهيل خدمات المياه والصرف الصحي الأساسية وضمان استمرارية عملها في مدينة حلب والريف الشرقي لمحافظة حلب.</p><p>شمل نطاق العمل تقديم الاستشارات الهندسية للمشاريع التالية:</p><ul><li>إعادة تأهيل شبكات المياه في أحياء الزبدية، المرجة، الكلاسة، كرم الدعدع، وكرم الجزماتي في مدينة حلب</li><li>إعادة تأهيل شبكات المياه في مسكنة، دير حافر، وتل أسود في ريف حلب الشرقي</li><li>إعادة تأهيل محطات الضخ ومحطات المعالجة في مدينة حلب والريف الشرقي</li><li>إعادة تأهيل شبكات الصرف الصحي في أحياء حلب الحضرية وفي جبرين ودير حافر ومسكنة</li></ul>`
          }
        },
        {
          id: "water_khafsa",
          title: {
            en: "Feasibility Study & Rehabilitation of Khafsa Water Treatment Plant",
            ar: "دراسة الجدوى وإعادة تأهيل محطة معالجة مياه الخفسة"
          },
          image: "images/projects/water/khafsa_wtp_main.jpg",
          gallery: [
            "images/projects/water/khafsa_wtp_01.jpg",
            "images/projects/water/khafsa_wtp_02.jpg"
          ],
          meta: {
            en: { Client: "ICRC", Location: "Khafsa, Aleppo" },
            ar: { "العميل": "اللجنة الدولية للصليب الأحمر (ICRC)", "الموقع": "الخفسة، حلب" }
          },
          content: {
            en: `<p>The potable water system of the city of Aleppo was greatly impacted by the regional crisis.</p><p>The Khafsa Water Treatment Plant is a core element in the water supply system of Aleppo. Due to this, ICRC initiated the full rehabilitation feasibility study of the Khafsa Water Treatment Plant. PEC prepared the source information required to complete the study, and searched for all problems available in the Khafsa stations. The impact of this study at the Ministry of Water Resources and Aleppo water board Authority was positively high.</p><p>The main objective of this study is to describe the design concept of the needed rehabilitation for the different components of the Khafsa Treatment Plant. These components include the Intake Station, WTP1, WTP2, Manbij and Tal Aswad Stations, Pipes and Channels, in addition to the power network.</p><p>The study presents a detailed analysis of the needed rehabilitation measures and distributes these into different priorities. Based on these prioritization levels, a detailed cost analysis is conducted and presented, where the costs are distributed by priority and by field in order to allow a better analysis for future potential donors.</p>`,
            ar: `<p>تأثرت منظومة مياه الشرب في مدينة حلب بشكل كبير، وتُعد محطة معالجة مياه الخفسة العنصر الأساسي في إمداد المدينة بالمياه. وبناءً عليه أطلقت اللجنة الدولية للصليب الأحمر (ICRC) دراسة الجدوى الشاملة لإعادة تأهيل المحطة.</p><p>أعدّت PEC البيانات المرجعية اللازمة لإتمام الدراسة وحصر جميع الأعطال الفنية في محطات الخفسة، وشمل ذلك محطة المأخذ، ومحطتي المعالجة WTP1 و WTP2، ومحطتي منبج وتل أسود، والأنابيب والقنوات، إضافة إلى شبكة التغذية الكهربائية.</p><p>قدمت الدراسة تحليلاً تفصيلياً لإجراءات التأهيل المطلوبة وتوزيعها حسب الأولويات مع تحليل مالي دقيق للتكاليف لدعم الجهات المانحة المستقبلية.</p>`
          }
        },
        {
          id: "water_ain_tannour",
          title: {
            en: "Diagnostic & Rehabilitation Feasibility Study Ain Al Tannour Pumping Station",
            ar: "الدراسة التشخيصية وجدوى إعادة تأهيل محطة ضخ عين التنور"
          },
          image: "images/projects/water/ain_tannour_main.jpg",
          gallery: [
            "images/projects/water/ain_tannour_01.jpg",
            "images/projects/water/ain_tannour_02.jpg"
          ],
          meta: {
            en: { Location: "50km west of Homs / 7km west of Al-Qusayer" },
            ar: { "الموقع": "50 كم غرب حمص / 7 كم غرب القصير" }
          },
          content: {
            en: `<p>Ain Al Tannour PS is in the western direction 50km from Homs City and about 7 Km west of Al-Qusayer City. The estimated area is about 5000m2, and it is rich in forest trees from all directions. It has several components, but not all the components of the PS are currently functioning in parallel at the same time. The purpose of the project is to detect all weak parts of the station and propose a set of measures that raise the water production of the station.</p>`,
            ar: `<p>تقع محطة ضخ عين التنور على بعد 50 كم غرب مدينة حمص وحوالي 7 كم غرب مدينة القصير على مساحة تقدر بـ 5000 متر مربع. يهدف المشروع إلى تشخيص كافة نقاط الضعف في مكونات المحطة واقتراح حزمة من الإجراءات الفنية لرفع الطاقة الإنتاجية للمياه وضمان عمل مكوناتها بالتوازي بكفاءة عالية.</p>`
          }
        },
        {
          id: "water_al_qusair",
          title: {
            en: "Diagnostic & Rehabilitation Feasibility Study Al-Qusair Pumping Station",
            ar: "الدراسة التشخيصية وجدوى إعادة تأهيل محطة ضخ القصير"
          },
          image: "images/projects/water/al_qusair_main.jpg",
          gallery: [
            "images/projects/water/al_qusair_01.jpg",
            "images/projects/water/al_qusair_02.jpg"
          ],
          meta: {
            en: { Location: "80km south of Hama / 2.5km SW of Al-Qusayer" },
            ar: { "الموقع": "80 كم جنوب حماة / 2.5 كم جنوب غرب القصير" }
          },
          content: {
            en: `<p>Al-Qusair Water Treatment Plant (Filtration station) is in the southern direction 80km from Hama City and about 2.5 Km south west of Al-Qusayer City. The purpose of the project is to detect all weak parts of the WTP and propose a set of measures that raise the water production of the station. The project also includes 12 pumping stations located on the delivery channel used to draw water to Hama and Samalieh town.</p>`,
            ar: `<p>تقع محطة تصفية مياه القصير على بعد 80 كم جنوب مدينة حماة و2.5 كم جنوب غرب مدينة القصير. يهدف المشروع إلى تحديد كافة نقاط الضعف في المحطة واقتراح الحلول الهندسية لرفع إنتاجيتها، كما يشمل دراسة 12 محطة ضخ واقعة على قناة الجر المغذية لمدينة حماة وبلدة السلمية.</p>`
          }
        },
        {
          id: "water_ain_albeda",
          title: {
            en: "Rehabilitating the Pumping Station of Ain-Albeda",
            ar: "إعادة تأهيل محطة ضخ عين البيضا"
          },
          image: "images/projects/water/ain_albeda_main.jpg",
          gallery: [
            "images/projects/water/ain_albeda_01.jpg",
            "images/projects/water/ain_albeda_02.jpg"
          ],
          meta: {
            en: { Client: "ICRC", Location: "Al-Bab, Syria" },
            ar: { "العميل": "اللجنة الدولية للصليب الأحمر (ICRC)", "الموقع": "الباب، سوريا" }
          },
          content: {
            en: `<p>When water supply from Al-Khafsa WTP to Aleppo city was interrupted and Ain-Albaida pumping station suffered structural and mechanical damage, PEC collaborated with ICRC to execute the maintenance and restoration of Ain-Albaida station to make it functioning again. The tasks assigned to PEC in this project included identifying the damages done in the station, redesigning it, and preparing tender documents for maintenance.</p>`,
            ar: `<p>عند انقطاع إمدادات المياه من محطة الخفسة إلى مدينة حلب وتعرض محطة ضخ عين البيضا لأضرار إنشائية وميكانيكية، تعاونت PEC مع اللجنة الدولية للصليب الأحمر لتنفيذ صيانة وإعادة تأهيل المحطة لإعادتها إلى الخدمة، وشملت المهام حصر الأضرار، إعادة التصميم، وإعداد وثائق مناقصات الصيانة.</p>`
          }
        }
      ]
    },
    {
      id: "cat_design",
      title: { en: "Design Projects", ar: "مشاريع التصميم الهندسي" },
      heroCaption: {
        en: "Hydrological, architectural & structural engineering design",
        ar: "التصميم الهيدرولوجي والمعماري والإنشائي المتكامل"
      },
      heroImage: "images/projects/design/cat_design_banner.jpg",
      items: [
        {
          id: "design_pumping_stations",
          title: { en: "Water Pumping Stations", ar: "تصميم محطات ضخ المياه" },
          image: "images/projects/design/euphrates_pumps_main.jpg",
          gallery: [
            "images/projects/design/euphrates_pumps_01.jpg",
            "images/projects/design/euphrates_pumps_02.jpg"
          ],
          meta: {
            en: { Location: "Euphrates River", Scope: "7 Pumping Stations" },
            ar: { "الموقع": "نهر الفرات", "النطاق": "7 محطات ضخ متكاملة" }
          },
          content: {
            en: `<p>PEC has the experience in dealing with water projects and the design of pumping stations. Based on extensive staff experience, Engineers of PEC are capable of doing the design of such projects, including the complete engineering design of 7 pumping stations planned on the Euphrates river.</p>`,
            ar: `<p>تمتلك PEC خبرة واسعة في تصميم مشاريع المياه ومحطات الضخ، حيث أنجز مهندسو الشركة التصميم الهندسي المتكامل لـ 7 محطات ضخ مخططة على نهر الفرات بكافة تخصصاتها المدنية والميكانيكية والكهربائية.</p>`
          }
        },
        {
          id: "design_hotel",
          title: { en: "The 13-Story Park Hotel in the City Center", ar: "فندق بارك ذو الـ 13 طابقاً في وسط المدينة" },
          image: "images/projects/design/park_hotel_design_main.jpg",
          gallery: [
            "images/projects/design/park_hotel_design_01.jpg",
            "images/projects/design/park_hotel_design_02.jpg"
          ],
          meta: {
            en: { Type: "Turn Key Project", Location: "Near Baghdad Station, Aleppo" },
            ar: { "نوع المشروع": "تسليم مفتاح (Turn Key)", "الموقع": "قرب محطة بغداد، حلب" }
          },
          content: {
            en: `<p>The 13-story hotel located near the main railway station of Aleppo (Baghdad Station). This hotel facing the public park of Aleppo has an excellent spot for nice scenery.</p><p>This hotel construction was a Turn Key project, completely executed by PEC.</p>`,
            ar: `<p>فندق مكون من 13 طابقاً يقع بالقرب من محطة السكك الحديدية الرئيسية في حلب (محطة بغداد) وبإطلالة مباشرة على الحديقة العامة. تم تصميم وتنفيذ هذا الفندق بالكامل من قبل شركة PEC بنظام تسليم المفتاح.</p>`
          }
        },
        {
          id: "design_le_raoul",
          title: { en: "The Le Raoul Hotel", ar: "فندق لو راؤول (Le Raoul)" },
          image: "images/projects/design/le_raoul_hotel_main.jpg",
          gallery: [
            "images/projects/design/le_raoul_hotel_01.jpg",
            "images/projects/design/le_raoul_hotel_02.jpg"
          ],
          meta: {
            en: { Category: "4-Star, 8-Story Hotel", Location: "Commercial District of Aleppo" },
            ar: { "التصنيف": "فندق 4 نجوم - 8 طوابق", "الموقع": "المنطقة التجارية في حلب" }
          },
          content: {
            en: `<p>This 4-star, 8-story hotel building also located in the commercial district of Aleppo - Syria, is a distinct masterpiece. The two-story lobby topped by a mezzanine-type restaurant with a spiral stairs in between gives this hotel an architectural edge.</p><p>The project officially granted all municipal and engineering permissions in Aleppo city.</p>`,
            ar: `<p>يُعد هذا الفندق ذو الـ 8 طوابق من فئة 4 نجوم في المنطقة التجارية بحلب تحفة معمارية متميزة، حيث يضم بهواً بارتفاع طابقين يعلوه مطعم ميزانين يربطهما درج حلزوني أنيق، وقد حصل المشروع على كافة التراخيص البلدية والهندسية الرسمية في مدينة حلب.</p>`
          }
        },
        {
          id: "design_wastewater",
          title: { en: "Wastewater Treatment Plants", ar: "تصميم محطات معالجة مياه الصرف الصحي" },
          image: "images/projects/design/wastewater_plants_main.jpg",
          gallery: [
            "images/projects/design/wastewater_plants_01.jpg",
            "images/projects/design/wastewater_plants_02.jpg"
          ],
          meta: {
            en: { Partner: "MPE Turkish Company", Locations: "Palmyra & Rsas (South of Daraa)" },
            ar: { "الشريك": "شركة MPE التركية", "المواقع": "تدمر ورساس (جنوب درعا)" }
          },
          content: {
            en: `<p>PEC has the experience of doing the hydrological and structural design of wastewater treatment plants, having designed two complete plants in cooperation with MPE Turkish company for the city of Palmyra and Rsas (south of Daraa - Syria).</p>`,
            ar: `<p>أنجزت PEC التصميم الهيدرولوجي والإنشائي المتكامل لمحطتين لمعالجة مياه الصرف الصحي بالتعاون مع شركة MPE التركية، وذلك لصالح مدينة تدمر وبلدة رساس جنوب درعا.</p>`
          }
        },
        {
          id: "design_hot_water_prison",
          title: { en: "Providing Hot Water to Aleppo Prison", ar: "منظومة تسخين المياه بالطاقة الشمسية لسجن حلب" },
          image: "images/projects/design/solar_water_system_main.jpg",
          gallery: [
            "images/projects/design/solar_water_system_01.jpg",
            "images/projects/design/solar_water_system_02.jpg"
          ],
          meta: {
            en: { Client: "ICRC", Capacity: "16,000 Liters (Solar + Burner)" },
            ar: { "العميل": "اللجنة الدولية للصليب الأحمر (ICRC)", "السعة": "16,000 لتر (طاقة شمسية + حراق)" }
          },
          content: {
            en: `<p>This system is designed for providing hot water to Aleppo central prison and it depends on two systems: 1) Using Solar Energy to heat 16,000 Liters of water, and 2) Using a burner to heat water coming from the hot water tanks in case the temperature of the heated water is below an acceptable value (40 degrees). The design of the system is done by PEC at the request of ICRC.</p>`,
            ar: `<p>صُممت هذه المنظومة لتأمين المياه الساخنة لسجن حلب المركزي بالاعتماد على نظامين متكاملين: الأول باستخدام الطاقة الشمسية لتسخين 16,000 لتر من المياه، والثاني باستخدام حراق مساند يعمل تلقائياً في حال انخفاض درجة حرارة المياه عن 40 درجة مئوية، وذلك بطلب من اللجنة الدولية للصليب الأحمر.</p>`
          }
        }
      ]
    },
    {
      id: "cat_rehab",
      title: { en: "Rehabilitation & Outfitting", ar: "الترميم والتجهيز المعماري" },
      heroCaption: {
        en: "Turn-key architectural outfitting & commercial infrastructure upgrade",
        ar: "الإكساء المعماري بنظام تسليم المفتاح وتأهيل المنشآت التجارية"
      },
      heroImage: "images/projects/rehab/cat_rehab_banner.jpg",
      items: [
        {
          id: "rehab_bemo",
          title: { en: "The Execution and Outfitting of the BEMO Bank Building in the Industrial City", ar: "تنفيذ وإكساء مبنى بنك بيمو في المدينة الصناعية" },
          image: "images/projects/rehab/bemo_industrial_main.jpg",
          gallery: [
            "images/projects/rehab/bemo_industrial_01.jpg",
            "images/projects/rehab/bemo_industrial_02.jpg"
          ],
          meta: {
            en: { Role: "Main Contractor", Scope: "Turn-Key Execution & Retrofitting" },
            ar: { "الدور": "المقاول الرئيسي", "النطاق": "تنفيذ تسليم مفتاح وتدعيم إنشائي" }
          },
          content: {
            en: `<p>PEC was the main contractor of the project as a turn-key execution project.</p><p>PEC is assigned by BEMO bank as main contractor for all its branches in Aleppo city.</p><p>After the building sustained structural damage, PEC served as the supervisor of the retrofitting and rehabilitation process of the building.</p>`,
            ar: `<p>تولت PEC دور المقاول الرئيسي لتنفيذ وإكساء مبنى بنك بيمو في المدينة الصناعية بنظام تسليم المفتاح، كما اعتمدها البنك مقاولاً رئيسياً لكافة فروعه في مدينة حلب، وأشرفت الشركة لاحقاً على أعمال التدعيم وإعادة التأهيل الإنشائي للمبنى.</p>`
          }
        },
        {
          id: "rehab_sheraton",
          title: { en: "The Rehabilitation of Sheraton Hotel", ar: "إعادة تأهيل فندق شيراتون حلب" },
          image: "images/projects/rehab/sheraton_rehab_main.jpg",
          gallery: [
            "images/projects/rehab/sheraton_rehab_01.jpg",
            "images/projects/rehab/sheraton_rehab_02.jpg"
          ],
          meta: {
            en: { Type: "Turn-key Project", Duration: "5 Months Intensive Work" },
            ar: { "نوع المشروع": "تسليم مفتاح", "المدة": "5 أشهر من العمل المكثف" }
          },
          content: {
            en: `<p>The Sheraton hotel in Aleppo was rehabilitated externally and internally as a turn-key project completed in a short period of 5 months of intensive engineering and outfitting work.</p>`,
            ar: `<p>أُعيد تأهيل فندق شيراتون حلب داخلياً وخارجياً كمشروع تسليم مفتاح أُنجز خلال فترة قياسية بلغت 5 أشهر من العمل الهندسي والتجهيز المكثف.</p>`
          }
        },
        {
          id: "rehab_alkalimah",
          title: { en: "The Rehabilitation of Al-Kalimah School in Aleppo", ar: "إعادة تأهيل مدرسة الكلمة في حلب" },
          image: "images/projects/rehab/alkalimah_school_main.jpg",
          gallery: [
            "images/projects/rehab/alkalimah_school_01.jpg",
            "images/projects/rehab/alkalimah_school_02.jpg"
          ],
          meta: {
            en: { Project_Value: "$1,300,000", Owner: "Assyrian Orthodox Church" },
            ar: { "قيمة المشروع": "1,300,000 دولار", "الجهة المالكة": "كنيسة السريان الأرثوذكس" }
          },
          content: {
            en: `<p>The school sustained severe structural and architectural damage and was fully rehabilitated by PEC for the Assyrian Orthodox Church to restore educational operations to modern safety standards.</p>`,
            ar: `<p>تعرضت المدرسة لأضرار إنشائية ومعمارية جسيمة، وقامت شركة PEC بإعادة تأهيلها بالكامل لصالح كنيسة السريان الأرثوذكس لإعادة العملية التعليمية وفق أحدث معايير السلامة.</p>`
          }
        },
        {
          id: "rehab_bemo_furkan",
          title: { en: "The Rehabilitation of Bank BEMO Saudi Fransi – Furkan New Branch in Aleppo", ar: "تأهيل فرع بنك بيمو السعودي الفرنسي الجديد في الفرقان بحلب" },
          image: "images/projects/rehab/bemo_furkan_main.jpg",
          gallery: [
            "images/projects/rehab/bemo_furkan_01.jpg",
            "images/projects/rehab/bemo_furkan_02.jpg"
          ],
          meta: {
            en: { Duration: "4 Months", Location: "Al-Furkan, Aleppo" },
            ar: { "مدة التنفيذ": "4 أشهر", "الموقع": "الفرقان، حلب" }
          },
          content: {
            en: `<p>The new branch bank involved the full renovation of an existing property converted into a modern bank branch. The required standard was of high quality and the project execution was completed within 4 months.</p>`,
            ar: `<p>تضمن المشروع التجديد الشامل لعقار قائم وتحويله إلى فرع مصرفي حديث بأعلى المواصفات الفنية والجمالية، حيث تم إنجاز التنفيذ بالكامل خلال 4 أشهر.</p>`
          }
        },
        {
          id: "rehab_odeh_bank",
          title: { en: "The Retrofitting and Rehabilitation of Odeh Bank Head Quarter in Aleppo", ar: "تدعيم وإعادة تأهيل المقر الرئيسي لبنك عودة في حلب" },
          image: "images/projects/rehab/odeh_bank_main.jpg",
          gallery: [
            "images/projects/rehab/odeh_bank_01.jpg",
            "images/projects/rehab/odeh_bank_02.jpg"
          ],
          meta: {
            en: { Location: "Aleppo", Method: "Micro Piles & Internal RC Walls" },
            ar: { "الموقع": "حلب", "أسلوب التدعيم": "أوتاد دقيقة وجدران بيتونية مسلحة داخلية" }
          },
          content: {
            en: `<p>The building of the bank is a historic stone building that suffered structural problems. PEC retrofitted the building using micro piles, and reinforced concrete (RC) walls were added from inside to increase its stability and coherence.</p>`,
            ar: `<p>مبنى البنك هو بناء حجري تاريخي عانى من مشاكل إنشائية، وقامت PEC بتدعيمه باستخدام الأوتاد الدقيقة (Micro Piles) وإضافة جدران قص بيتونية مسلحة من الداخل لرفع استقراره وتماسكه الإنشائي.</p>`
          }
        }
      ]
    },
    {
      id: "cat_supervision",
      title: { en: "Supervision Projects", ar: "مشاريع الإشراف الهندسي" },
      heroCaption: {
        en: "Multi-level infrastructure bridges, specialized laboratories & landmark supervision",
        ar: "الإشراف على الجسور متعددة المستويات والمخابر التخصصية والمباني الكبرى"
      },
      heroImage: "images/projects/supervision/cat_supervision_banner.jpg",
      items: [
        {
          id: "sup_hanano",
          title: { en: "The Supervision of the Intersection Project in Hanano - Aleppo", ar: "الإشراف على مشروع عقدة هنانو المرورية - حلب" },
          image: "images/projects/supervision/hanano_bridge_main.jpg",
          gallery: [
            "images/projects/supervision/hanano_bridge_01.jpg",
            "images/projects/supervision/hanano_bridge_02.jpg"
          ],
          meta: {
            en: { Structure: "Two Levels of Roads and Bridges", Location: "Eastern Aleppo" },
            ar: { "المنشأ": "مستويان من الطرق والجسور", "الموقع": "شرق حلب" }
          },
          content: {
            en: `<p>The project consists of two levels of roads and bridges located at the eastern part of Aleppo. It is considered as the continuation of the Sakhour intersection.</p>`,
            ar: `<p>يتكون المشروع من مستويين من الطرق والجسور في الجزء الشرقي من مدينة حلب، ويُعد الامتداد الحيوي لعقدة الصاخور المرورية.</p>`
          }
        },
        {
          id: "sup_sakhour",
          title: { en: "The Supervision of the Intersection Project in Sakhour - Aleppo", ar: "الإشراف على مشروع عقدة الصاخور المرورية - حلب" },
          image: "images/projects/supervision/sakhour_bridge_main.jpg",
          gallery: [
            "images/projects/supervision/sakhour_bridge_01.jpg",
            "images/projects/supervision/sakhour_bridge_02.jpg"
          ],
          meta: {
            en: { Structure: "Three Levels of Roads and Bridges", Location: "Eastern Aleppo (Airport Road)" },
            ar: { "المنشأ": "ثلاثة مستويات من الطرق والجسور", "الموقع": "شرق حلب (طريق المطار)" }
          },
          content: {
            en: `<p>The project consists of three levels of roads and bridges located at the eastern part of Aleppo. It is considered as the main exit road of Aleppo towards its airport.</p>`,
            ar: `<p>يتألف المشروع من ثلاثة مستويات من الطرق والجسور في شرق مدينة حلب، ويمثل المحور الرئيسي لخروج المدينة باتجاه مطار حلب الدولي.</p>`
          }
        },
        {
          id: "sup_icarda",
          title: { en: "The Planning and Supervision for the Execution of the Bio Contamination Laboratory at ICARDA", ar: "التخطيط والإشراف على تنفيذ مخبر التلوث الحيوي في إيكاردا (ICARDA)" },
          image: "images/projects/supervision/icarda_lab_main.jpg",
          gallery: [
            "images/projects/supervision/icarda_lab_01.jpg",
            "images/projects/supervision/icarda_lab_02.jpg"
          ],
          meta: {
            en: { Client: "ICARDA", Scope: "Planning and Supervision" },
            ar: { "العميل": "المركز الدولي للبحوث الزراعية في المناطق الجافة (ICARDA)", "النطاق": "التخطيط والإشراف الهندسي" }
          },
          content: {
            en: `<p>This very special project had to be constructed with a very high quality of work required to install accurate scientific and laboratory equipment.</p>`,
            ar: `<p>تطلّب هذا المشروع التخصصي أعلى درجات الدقة والجودة في التنفيذ ليتوافق مع متطلبات تركيب الأجهزة العلمية والمخبرية الحساسة.</p>`
          }
        },
        {
          id: "sup_sheraton_old",
          title: { en: "The Sheraton Aleppo in the Old City", ar: "فندق شيراتون حلب في المدينة القديمة" },
          image: "images/projects/supervision/sheraton_old_city_main.jpg",
          gallery: [
            "images/projects/supervision/sheraton_old_city_01.jpg",
            "images/projects/supervision/sheraton_old_city_02.jpg"
          ],
          meta: {
            en: { Role: "Owner Representative", Contractor: "Khourafi", Consultant: "Khatib & Alami" },
            ar: { "الدور": "ممثل المالك", "المقاول": "مجموعة الخرافي", "الاستشاري": "خطيب وعلمي" }
          },
          content: {
            en: `<p>As owner representative of the Sheraton Hotel of Aleppo, a 9-story building built by Khourafi contractor and consulting company Khatib &amp; Alami, PEC was responsible for supervising and following the whole project.</p>`,
            ar: `<p>بصفتها ممثلاً للمالك في مشروع فندق شيراتون حلب المؤلف من 9 طوابق، والذي نفذته شركة الخرافي بإشراف استشاري من خطيب وعلمي، تولت PEC مسؤولية الإشراف ومتابعة كافة مراحل المشروع.</p>`
          }
        }
      ]
    },
    {
      id: "cat_construction",
      title: { en: "Construction Projects", ar: "مشاريع البناء والتشييد" },
      heroCaption: {
        en: "Large-scale educational complexes and modern civil construction",
        ar: "المجمعات التعليمية الكبرى ومشاريع التشييد المدني الحديثة"
      },
      heroImage: "images/projects/construction/cat_construction_banner.jpg",
      items: [
        {
          id: "const_french_school",
          title: { en: "The Construction of the French School in Aleppo City", ar: "بناء المدرسة الفرنسية في مدينة حلب" },
          image: "images/projects/construction/french_school_main.jpg",
          gallery: [
            "images/projects/construction/french_school_01.jpg",
            "images/projects/construction/french_school_02.jpg"
          ],
          meta: {
            en: { Location: "Cordoba Hills (15 km SW of Aleppo)", Scope: "Educational Complex & Sports Facilities" },
            ar: { "الموقع": "تلال قرطبة (15 كم جنوب غرب حلب)", "النطاق": "مجمع تعليمي ومرافق رياضية متكاملة" }
          },
          content: {
            en: `<p>The school is located at Cordoba Hills neighborhood, near the village of Kafr Joum, 15 km south-west of Aleppo city, near the Aleppo-Damascus highway. It is a large educational complex consisting of several buildings and sports facilities.</p>`,
            ar: `<p>تقع المدرسة في ضاحية تلال قرطبة بالقرب من قرية كفرجوم على بعد 15 كم جنوب غرب مدينة حلب بمحاذاة أوتوستراد حلب – دمشق، وهي مجمع تعليمي متكامل يضم عدة مبانٍ ومرافق رياضية حديثة.</p>`
          }
        },
        {
          id: "const_park_hotel",
          title: { en: "The 13-Story Park Hotel in the City Center", ar: "تشييد فندق بارك ذو الـ 13 طابقاً في وسط المدينة" },
          image: "images/projects/construction/park_hotel_const_main.jpg",
          gallery: [
            "images/projects/construction/park_hotel_const_01.jpg",
            "images/projects/construction/park_hotel_const_02.jpg"
          ],
          meta: {
            en: { Type: "Turn Key Project", Location: "Near Baghdad Station, Aleppo" },
            ar: { "نوع المشروع": "تسليم مفتاح", "الموقع": "قرب محطة بغداد، حلب" }
          },
          content: {
            en: `<p>The 13-story hotel located near the main railway station of Aleppo (Baghdad Station). This hotel facing the public park of Aleppo has an excellent spot for nice scenery.</p><p>This hotel construction was a Turn Key project, completely executed by PEC.</p>`,
            ar: `<p>تشييد فندق من 13 طابقاً قرب محطة بغداد في حلب بإطلالة مباشرة على الحديقة العامة، وقد نفذت PEC المشروع بالكامل بنظام تسليم المفتاح.</p>`
          }
        }
      ]
    },
    {
      id: "cat_pumping_tests",
      title: { en: "Pumping Tests of Boreholes", ar: "اختبارات ضخ الآبار الجوفية" },
      heroCaption: {
        en: "Hydrogeological step-tests and groundwater quality analysis",
        ar: "الاختبارات الهيدروجيولوجية المتدرجة وتحليل جودة المياه الجوفية"
      },
      heroImage: "images/projects/pumping/cat_pumping_banner.jpg",
      items: [
        {
          id: "pump_aleppo",
          title: { en: "Performing Boreholes Pumping Tests in Aleppo", ar: "إجراء اختبارات ضخ الآبار في حلب" },
          image: "images/projects/pumping/pumping_aleppo_main.jpg",
          gallery: [
            "images/projects/pumping/pumping_aleppo_01.jpg",
            "images/projects/pumping/pumping_aleppo_02.jpg"
          ],
          meta: {
            en: { Client: "ICRC Aleppo", Method: "3-Day Step Test" },
            ar: { "العميل": "اللجنة الدولية للصليب الأحمر - حلب", "الطريقة": "اختبار الضخ المتدرج (3 أيام)" }
          },
          content: {
            en: `<p>This project was executed by PEC for ICRC Aleppo. The purpose of doing the pumping test for the boreholes is to assess the hydraulic performance of the borehole, and decide the operating flow rate of the borehole with its other main characteristics.</p><p>A step test was used to obtain the required results. A step test is designed to establish the short-term relationship between yield and drawdown for the borehole being tested. It consists of pumping the borehole in a sequence of different pumping rates, for relatively short periods (3 days). PEC was responsible to supervise the pumping tests and prepare a technical report for each test.</p>`,
            ar: `<p>نُفذ هذا المشروع لصالح اللجنة الدولية للصليب الأحمر في حلب بهدف تقييم الأداء الهيدروليكي للآبار وتحديد غزارة التشغيل المثلى وخصائصها الفنية عبر اختبارات الضخ المتدرج لمدة 3 أيام وإعداد التقارير الفنية التفصيلية لكل بئر.</p>`
          }
        },
        {
          id: "pump_idlib",
          title: { en: "Supervising 5 Wells Pumping Tests in Islamin Area, in the Countryside of IDLIB", ar: "الإشراف على اختبارات ضخ 5 آبار في منطقة إسلامين بريف إدلب" },
          image: "images/projects/pumping/pumping_idlib_main.jpg",
          gallery: [
            "images/projects/pumping/pumping_idlib_01.jpg",
            "images/projects/pumping/pumping_idlib_02.jpg"
          ],
          meta: {
            en: { Client: "Action Against Hunger (AAH)", Location: "Islamin Region, Idlib" },
            ar: { "العميل": "منظمة العمل ضد الجوع (AAH)", "الموقع": "منطقة إسلامين، إدلب" }
          },
          content: {
            en: `<p>This project was done by PEC for “Action Against Hunger (AAH)”. The task of PEC was to supervise the experiments of pumping five wells in the Idlib countryside, located in the Islamin region. A daily report was submitted to AAH explaining the contractor work and measurements of flow for each well. Water specimens were taken to the laboratory to find the properties of well water, followed by a comprehensive general report at completion.</p>`,
            ar: `<p>أشرفت PEC لصالح منظمة العمل ضد الجوع (AAH) على تجارب ضخ خمسة آبار في ريف إدلب، مع تقديم تقارير يومية لقياسات الغزارة وأخذ عينات مخبرية لتحليل خصائص المياه وإصدار التقرير الفني الشامل عند الإنجاز.</p>`
          }
        }
      ]
    },
    {
      id: "cat_retrofitting",
      title: { en: "Retrofitting of Buildings", ar: "تدعيم المباني إنشائياً" },
      heroCaption: {
        en: "Seismic structural strengthening and post-earthquake restoration",
        ar: "التدعيم الإنشائي المقاوم للزلازل وإعادة التأهيل بعد الزلزال"
      },
      heroImage: "images/projects/retrofitting/cat_retrofitting_banner.jpg",
      items: [
        {
          id: "retro_earthquake",
          title: { en: "The Retrofitting of 30 Buildings in Aleppo City After the Major Earthquake", ar: "تدعيم 30 مبنى في مدينة حلب بعد الزلزال المدمر" },
          image: "images/projects/retrofitting/earthquake_retro_main.jpg",
          gallery: [
            "images/projects/retrofitting/earthquake_retro_01.jpg",
            "images/projects/retrofitting/earthquake_retro_02.jpg"
          ],
          meta: {
            en: { Project_Value: "$500,000", Funder: "Middle East Council of Churches", Scope: "30 Buildings" },
            ar: { "قيمة المشروع": "500,000 دولار", "الممول": "مجلس كنائس الشرق الأوسط", "النطاق": "30 مبنى سكنياً" }
          },
          content: {
            en: `<p>Following the major regional earthquake, the Middle East Council of Churches funded the retrofitting of 30 buildings in Aleppo city. PEC was selected to manage and supervise the retrofitting process by doing the structural retrofitting design first, then selecting the contractors and finally supervising the retrofitting construction.</p>`,
            ar: `<p>عقب الزلزال الكبير الذي ضرب المنطقة، موّل مجلس كنائس الشرق الأوسط مشروع تدعيم 30 مبنى في مدينة حلب، حيث تم اختيار PEC لإدارة العملية بالكامل بدءاً من إعداد الدراسات التصميمية للتدعيم الإنشائي، مروراً باختيار المقاولين، وصولاً إلى الإشراف الميداني على التنفيذ.</p>`
          }
        }
      ]
    },
    {
      id: "cat_training",
      title: { en: "Education & Training", ar: "التعليم والتدريب الهندسي" },
      heroCaption: {
        en: "Technical capacity building & operations training",
        ar: "بناء القدرات الفنية وتدريب الكوادر التشغيلية"
      },
      heroImage: "images/projects/training/cat_training_banner.jpg",
      items: [
        {
          id: "train_courses",
          title: { en: "Training Courses Given to the Operators of Aleppo Water Establishment", ar: "دورات تدريبية تخصصية لمشغلي مؤسسة مياه حلب" },
          image: "images/projects/training/water_operators_main.jpg",
          gallery: [
            "images/projects/training/water_operators_01.jpg",
            "images/projects/training/water_operators_02.jpg"
          ],
          meta: {
            en: { Funder: "ICRC", Trainees: "74 per course", Locations: "Aleppo, Der Hafer & Safirah" },
            ar: { "الممول": "اللجنة الدولية للصليب الأحمر (ICRC)", "المتدربون": "74 متدرباً في كل دورة", "المواقع": "حلب، دير حافر، والسفيرة" }
          },
          content: {
            en: `<p>The International Committee of the Red Cross (ICRC) provided funding to train Operators from Aleppo Water Establishment. Three main specialized courses were delivered by PEC to operators from Aleppo city, Der Hafer town and Safirah town covering:</p><ul><li>Pumps &amp; Control Panels</li><li>Generators</li><li>Sand Filtration</li></ul><p>The total number of trainees in each course was 74.</p>`,
            ar: `<p>بتمويل من اللجنة الدولية للصليب الأحمر (ICRC)، قدمت PEC ثلاث دورات تدريبية متخصصة لمشغلي مؤسسة مياه حلب في مدينة حلب ودير حافر والسفيرة شملت المحاور التالية:</p><ul><li>المضخات ولوحات التحكم الكهربائية</li><li>المولدات الكهربائية</li><li>الترشيح الرملي ومحطات التصفية</li></ul><p>بلغ عدد المتدربين في كل دورة 74 متدرباً.</p>`
          }
        }
      ]
    }
  ]
};

function getPecData() {
  try {
    const raw = localStorage.getItem(PEC_STORAGE_KEY);
    if (!raw) {
      const cloned = JSON.parse(JSON.stringify(DEFAULT_PEC_DATA));
      localStorage.setItem(PEC_STORAGE_KEY, JSON.stringify(cloned));
      return cloned;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Storage unavailable, falling back to default data.", e);
    return JSON.parse(JSON.stringify(DEFAULT_PEC_DATA));
  }
}

function savePecData(data) {
  try {
    localStorage.setItem(PEC_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    alert("تعذر الحفظ في المتصفح (قد تكون مساحة التخزين ممتلئة بسبب حجم الصور المرفوعة مباشرة). يُنصح باستخدام مسارات الصور مثل images/... أو ضغط الصور.");
    return false;
  }
}

function resetPecData() {
  const cloned = JSON.parse(JSON.stringify(DEFAULT_PEC_DATA));
  savePecData(cloned);
  return cloned;
}
