const areas = ["Trade & geography", "Energy & environment", "Cities & housing", "Transport", "Business & finance"];
const papers = [
  {
    "id": 1,
    "year": 2026,
    "title": "Transcontinental Freight Rail Corridor Access and Inland Export Growth: Evidence from the China-Europe Railway Express",
    "authors": "Wang, J., Alekseeva, E. & Zhu, X.*",
    "journal": "Journal of Transport Geography",
    "url": "https://doi.org/10.1016/j.jtrangeo.2026.104854",
    "type": "Articles",
    "areas": [
      "Trade & geography",
      "Transport"
    ]
  },
  {
    "id": 2,
    "year": 2026,
    "title": "Disaster Exposure and Residential Solar Adoption: Urban Evidence from Japan",
    "authors": "Wang, J., Peng, C., Zhu, X.* & Qian, X.",
    "journal": "Land Use Policy",
    "url": "https://doi.org/10.1016/j.landusepol.2026.108144",
    "type": "Articles",
    "areas": [
      "Energy & environment",
      "Cities & housing"
    ]
  },
  {
    "id": 3,
    "year": 2026,
    "title": "High-Tech Plant Entry and Local House Prices: Evidence from Japan",
    "authors": "Wang, J., Qiu, T. & Zhu, X.*",
    "journal": "Regional Science Policy & Practice",
    "url": "https://doi.org/10.1016/j.rspp.2026.100299",
    "type": "Articles",
    "areas": [
      "Cities & housing",
      "Business & finance"
    ]
  },
  {
    "id": 4,
    "year": 2025,
    "title": "Substitution Effects of High-Speed Railway on Carbon Mitigation: From Theory to Empirics",
    "authors": "Wang, J., Du, H. & Lin, K.*",
    "journal": "Energy Economics",
    "url": "https://doi.org/10.1016/j.eneco.2025.108179",
    "type": "Articles",
    "areas": [
      "Energy & environment",
      "Transport"
    ]
  },
  {
    "id": 5,
    "year": 2025,
    "title": "The Consequence of Urban Shrinkage: Investigation on the Local Fiscal Revenue",
    "authors": "Wang, J., Zhang, L. & Lin, K.*",
    "journal": "Regional Science Policy & Practice",
    "url": "https://doi.org/10.1016/j.rspp.2025.100188",
    "type": "Articles",
    "areas": [
      "Cities & housing"
    ]
  },
  {
    "id": 6,
    "year": 2025,
    "title": "Spatial Migration Experience and Turnover Intention: Empirical Evidence from Japan",
    "authors": "Wang, J., Chen, X., Sun, F.* & Qian, X.",
    "journal": "Japanese Psychological Research",
    "url": "https://doi.org/10.1111/jpr.12460",
    "type": "Articles",
    "areas": [
      "Cities & housing"
    ]
  },
  {
    "id": 7,
    "year": 2024,
    "title": "Climate Change, Carbon Neutrality: the Role of Spatial Economics",
    "authors": "Wang, J.*, Zhu, X. & Chen, Y.",
    "journal": "The Annals of Regional Science",
    "url": "https://doi.org/10.1007/s00168-024-01294-x",
    "type": "Articles",
    "areas": [
      "Trade & geography",
      "Energy & environment"
    ]
  },
  {
    "id": 8,
    "year": 2024,
    "title": "Does Ownership Structure Influence Carbon Emission? Different Roles of Institutional Investors",
    "authors": "Fan, P., Qian, X., Wang, J. & Yamada, K.*",
    "journal": "Journal of Climate Finance",
    "url": "https://doi.org/10.1016/j.jclimf.2023.100030",
    "type": "Articles",
    "areas": [
      "Energy & environment",
      "Business & finance"
    ]
  },
  {
    "id": 9,
    "year": 2023,
    "title": "Does the Bullet Train Exacerbate Urban Shrinkage? Lessons from Japan",
    "authors": "Wang, L., Wang, J.* & Qian, X.",
    "journal": "Papers in Regional Science",
    "url": "https://doi.org/10.1111/pirs.12717",
    "type": "Articles",
    "areas": [
      "Cities & housing",
      "Transport"
    ]
  },
  {
    "id": 10,
    "year": 2023,
    "title": "Does Gender Diversity Matter? Female Directors and Firm Carbon Emissions in Japan",
    "authors": "Fan, P., Qian, X. & Wang, J.*",
    "journal": "Pacific-Basin Finance Journal",
    "url": "https://doi.org/10.1016/j.pacfin.2022.101931",
    "type": "Articles",
    "areas": [
      "Energy & environment",
      "Business & finance"
    ]
  },
  {
    "id": 11,
    "year": 2023,
    "title": "Unintended Consequences of Urban Shrinkage: Adverse Impacts on Local Household Carbon Emissions",
    "authors": "Wang, J., Hong, T., Sun, F.* & Qian, X.",
    "journal": "Urban Climate",
    "url": "https://doi.org/10.1016/j.uclim.2023.101761",
    "type": "Articles",
    "areas": [
      "Energy & environment",
      "Cities & housing"
    ]
  },
  {
    "id": 12,
    "year": 2022,
    "title": "Economic Geography and Cross-region Fertility Revisited",
    "authors": "Bu, N. & Wang, J.*",
    "journal": "Applied Economics Letters",
    "url": "https://doi.org/10.1080/13504851.2022.2102566",
    "type": "Articles",
    "areas": [
      "Trade & geography",
      "Cities & housing"
    ]
  },
  {
    "id": 13,
    "year": 2022,
    "title": "Industrial Agglomeration and Firm Energy Intensity: How Important is Spatial Proximity?",
    "authors": "Wang, J., Sun, F., Lv, K. & Wang, L.*",
    "journal": "Energy Economics",
    "url": "https://doi.org/10.1016/j.eneco.2022.106155",
    "type": "Articles",
    "areas": [
      "Trade & geography",
      "Energy & environment"
    ]
  },
  {
    "id": 14,
    "year": 2022,
    "title": "Spatial Agglomeration and Firm Productivity: Does Trade Status Matter?",
    "authors": "Liu, Q. & Wang, J.*",
    "journal": "Regional Science Policy & Practice",
    "url": "https://doi.org/10.1111/rsp3.12461",
    "type": "Articles",
    "areas": [
      "Trade & geography"
    ]
  },
  {
    "id": 15,
    "year": 2021,
    "title": "Revisiting Firm Innovation and Environmental Performance: Evidence from Japanese Firm-level Data",
    "authors": "Wang, J., Wang, L. S. & Qian, X.*",
    "journal": "Journal of Cleaner Production",
    "url": "https://doi.org/10.1016/j.jclepro.2020.124446",
    "type": "Articles",
    "areas": [
      "Energy & environment",
      "Business & finance"
    ]
  },
  {
    "id": 16,
    "year": 2021,
    "title": "Population Mobility, Urban Centrality and Subnetworks in China Revealed by Social Sensing Big Data",
    "authors": "Guo, H., Han, J. & Wang, J.*",
    "journal": "Environment and Planning A: Economy and Space",
    "url": "https://doi.org/10.1177/0308518x211035400",
    "type": "Articles",
    "areas": [
      "Trade & geography",
      "Cities & housing"
    ]
  },
  {
    "id": 17,
    "year": 2020,
    "title": "Techno-economic Assessment of Biogas Project: a Longitudinal Case Study from Japan",
    "authors": "Wang, J., Chai, Y., Shao, Y. & Qian, X.*",
    "journal": "Resources, Conservation & Recycling",
    "url": "https://doi.org/10.1016/j.resconrec.2020.105174",
    "type": "Articles",
    "areas": [
      "Energy & environment",
      "Business & finance"
    ]
  },
  {
    "id": 18,
    "year": 2020,
    "title": "Driving Factors of Urban Shrinkage: Examining the Role of Local Industrial Diversity",
    "authors": "Wang, J., Yang, Z. & Qian, X.*",
    "journal": "Cities",
    "url": "https://doi.org/10.1016/j.cities.2020.102646",
    "type": "Articles",
    "areas": [
      "Cities & housing"
    ]
  },
  {
    "id": 19,
    "year": 2019,
    "title": "Does Industrial Agglomeration Facilitate Environmental Performance: New Evidence from Urban China?",
    "authors": "Wang, Y. & Wang, J.*",
    "journal": "Journal of Environmental Management",
    "url": "https://doi.org/10.1016/j.jenvman.2019.07.015",
    "type": "Articles",
    "areas": [
      "Trade & geography",
      "Energy & environment"
    ]
  },
  {
    "id": 20,
    "year": 2019,
    "title": "Energy Efficiency, Carbon Dioxide Emission Efficiency and Related Abatement Costs in Regional China: A Synthesis of Input-output Analysis and DEA",
    "authors": "Cheng, Y., Lv, K., Wang, J.* & Xu, H.",
    "journal": "Energy Efficiency",
    "url": "https://doi.org/10.1007/s12053-018-9695-8",
    "type": "Articles",
    "areas": [
      "Energy & environment"
    ]
  },
  {
    "id": 21,
    "year": 2017,
    "title": "Energy Efficiency and Marginal Carbon Dioxide Emission Abatement Cost in Urban China",
    "authors": "Wang, J., Lv, K., Bian, Y.* & Cheng, Y.",
    "journal": "Energy Policy",
    "url": "https://doi.org/10.1016/j.enpol.2017.02.039",
    "type": "Articles",
    "areas": [
      "Energy & environment"
    ]
  },
  {
    "id": 22,
    "year": 2015,
    "title": "Home Market Effect, Spatial Wages Disparity: An Empirical Reinvestigation of China",
    "authors": "Wang, J.* & Xu, J.",
    "journal": "The Annals of Regional Science",
    "url": "https://doi.org/10.1007/s00168-015-0700-2",
    "type": "Articles",
    "areas": [
      "Trade & geography"
    ]
  },
  {
    "id": 23,
    "year": 2013,
    "title": "Industrial Agglomeration: Asymmetry of Regions and Trade Costs",
    "authors": "Wang, J.* & Zheng, X.-P.",
    "journal": "Review of Urban and Regional Development Studies",
    "url": "https://doi.org/10.1111/rurd.12008",
    "type": "Articles",
    "areas": [
      "Trade & geography"
    ]
  },
  {
    "id": 24,
    "year": 2013,
    "title": "Industrial Agglomeration and Dispersion of the Gate Region and Hinterland",
    "authors": "Wang, J.* & Zheng, X.-P.",
    "journal": "Ritsumeikan Economic Review",
    "url": "https://drive.google.com/file/d/1O3TfIU6SDtjdHYoxzipqixwhPLcNsnKr/view",
    "type": "Articles",
    "areas": [
      "Trade & geography"
    ]
  },
  {
    "id": 25,
    "year": 2026,
    "title": "Beyond Tourism Boom: Demand-Side Tourism Promotion Policies and Housing Prices",
    "authors": "Wang, J., Song, H., Hao, F. & Yang, J.*",
    "journal": "Revise and resubmit",
    "url": "",
    "type": "Working papers",
    "areas": [
      "Cities & housing"
    ]
  },
  {
    "id": 26,
    "year": 2026,
    "title": "Entity List Designations and Scientific Collaboration: Evidence from Chinese Universities",
    "authors": "Fan, H., Lin, Z., Liu, Q., Peng, F. & Wang, J.*",
    "journal": "Under revision",
    "url": "",
    "type": "Working papers",
    "areas": [
      "Trade & geography"
    ]
  },
  {
    "id": 27,
    "year": 2026,
    "title": "Transport Connectivity and Local Service Development in Shrinking Regions",
    "authors": "Wang, J., Guo, Y. & Yang, Z. H.*",
    "journal": "Working paper",
    "url": "",
    "type": "Working papers",
    "areas": [
      "Cities & housing",
      "Transport"
    ]
  },
  {
    "id": 28,
    "year": 2026,
    "title": "Family Governance and Asymmetric Supply Chain Reconfiguration under Trade Uncertainty",
    "authors": "Ding, D., Liu, Q., Wang, J.* & Zhu, X.",
    "journal": "Working paper",
    "url": "",
    "type": "Working papers",
    "areas": [
      "Trade & geography",
      "Business & finance"
    ]
  },
  {
    "id": 29,
    "year": 2026,
    "title": "Bringing Processing Trade Inland: Evidence from China’s Bonded Zones",
    "authors": "Peng, C. & Wang, J.*",
    "journal": "Working paper",
    "url": "",
    "type": "Working papers",
    "areas": [
      "Trade & geography"
    ]
  },
  {
    "id": 30,
    "year": 2025,
    "title": "Staying at Home and Residential Carbon Emissions",
    "authors": "Zhu, X., Wang, J.* & Qian, X.",
    "journal": "Working paper",
    "url": "",
    "type": "Working papers",
    "areas": [
      "Energy & environment",
      "Cities & housing"
    ]
  },
  {
    "id": 31,
    "year": 2018,
    "title": "Economic Analysis of Industrial Agglomeration",
    "authors": "Jian Wang",
    "journal": "Springer",
    "url": "https://link.springer.com/book/10.1007/978-981-10-7437-0",
    "type": "Book",
    "areas": [
      "Trade & geography"
    ]
  }
];
