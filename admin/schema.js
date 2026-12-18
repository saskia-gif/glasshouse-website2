/* ============================================================
   What the editor shows, and for which file.
   Add a field here and it appears in the editor.
   type: text | area | rich | bool | image | list | group
   ============================================================ */
export const SCHEMA = [
  {
    id:'copy', file:'content/copy.json', title:'Homepage & shared text',
    hint:'Headlines, intro lines and section labels.',
    shape:'object',
    fields:[
      {key:'hero', label:'Hero', type:'group', fields:[
        {key:'eyebrow', label:'Small line above the headline', type:'text'},
        {key:'line1', label:'Headline line 1', type:'text'},
        {key:'line2', label:'Headline line 2', type:'text'},
        {key:'line3', label:'Headline line 3', type:'text'},
        {key:'lede', label:'Intro sentence — desktop', type:'area'},
        {key:'ledePhone', label:'Intro sentence — mobile', type:'area'},
        {key:'filmCaption', label:'Caption above the phone', type:'text'},
        {key:'ctaWork', label:'Button — see the work', type:'text'},
        {key:'ctaWorkPhone', label:'Button — mobile hero (scrolls down)', type:'text'},
        {key:'ctaContact', label:'Button — get in touch', type:'text'}
      ]},
      {key:'proof', label:'Numbers section', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'sublabel', label:'Sub-label', type:'text'}
      ]},
      {key:'intro', label:'Homepage introduction', type:'group', fields:[
        {key:'statement', label:'Opening statement', type:'area'},
        {key:'para1', label:'Paragraph 1', type:'area'},
        {key:'para2', label:'Paragraph 2', type:'area'},
        {key:'closing', label:'Closing line', type:'area'},
        {key:'signoff', label:'Sign-off', type:'text'},
        {key:'image', label:'Picture beside this text', type:'image',
         help:'Portrait, 4:5. Leave empty to show the art-direction note instead.'},
        {key:'imageAlt', label:'Picture alt text', type:'text'}
      ]},
      {key:'work', label:'Selected work section', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'sublabel', label:'Sub-label', type:'text'}
      ]},
      {key:'testimonials', label:'Testimonials', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'items', label:'Quotes', type:'list', of:'group', summary:'quote', fields:[
          {key:'quote', label:'Quote', type:'area'},
          {key:'attrib', label:'Who said it', type:'text'}
        ]}
      ]},
      {key:'phone', label:'Mobile-only block', type:'group', fields:[
        {key:'workLine', label:'Line above the button', type:'text'},
        {key:'statement', label:'Closing statement', type:'area'},
        {key:'contactCta', label:'Get in touch button (mobile)', type:'text'}
      ]},
      {key:'cta', label:'Closing invitation', type:'group', fields:[
        {key:'heading', label:'Heading', type:'text'},
        {key:'button', label:'Button', type:'text'},
        {key:'mailPrefix', label:'Text before the email', type:'text'}
      ]},
      {key:'mobileHome', label:'Phone homepage', type:'group',
       help:'On a phone the homepage is seven full screens. Every word here is yours; the pictures, numbers, work, quote and services come from their own sections.', fields:[
        {key:'on', label:'Use the phone layout', type:'bool'},
        {key:'claimLabel', label:'Screen 2 — small label', type:'text'},
        {key:'claim', label:'Screen 2 — the statement', type:'area',
         help:'Wrap a word in <em>…</em> to set it in the bold sans face'},
        {key:'workLabel', label:'Screen 4 — label', type:'text'},
        {key:'workHeading', label:'Screen 4 — heading', type:'text'},
        {key:'workButton', label:'Screen 4 — button', type:'text'},
        {key:'voiceLabel', label:'Screen 5 — label', type:'text'},
        {key:'doesLabel', label:'Screen 6 — label', type:'text'},
        {key:'arrowDoor', label:'Arrow 1 says', type:'text'},
        {key:'arrowClaim', label:'Arrow 2 says', type:'text'},
        {key:'arrowProof', label:'Arrow 3 says', type:'text'},
        {key:'arrowWork', label:'Arrow 4 says', type:'text'},
        {key:'arrowVoice', label:'Arrow 5 says', type:'text'},
        {key:'arrowDoes', label:'Arrow 6 says', type:'text'},
        {key:'arrowInvite', label:'Arrow 7 says', type:'text'}
      ]},
      {key:'homeWall', label:'The moving band', type:'group',
       help:'The strip of client stills near the bottom of the homepage. Leave both empty and it builds itself from your case studies\u2019 vertical images.', fields:[
        {key:'images', label:'Pictures — desktop band', type:'list', of:'image'},
        {key:'phoneImages', label:'Pictures — mobile grid', type:'list', of:'image', help:'Four is the most that show'}
      ]},
      {key:'workPage', label:'Work page', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'heading', label:'Heading', type:'text'},
        {key:'allLabel', label:'First filter button', type:'text'},
        {key:'filters', label:'Filter buttons', type:'list', of:'group', summary:'label',
         help:'Leave this empty and the Work page has no filters at all \u2014 just the case studies. Add one and the buttons appear, in this order, with \u201cAll\u201d in front.', fields:[
          {key:'label', label:'Button text', type:'text'},
          {key:'match', label:'Shows case studies with this service', type:'text',
           help:'Must match the Services text on your case studies. Separate several with commas.'}
        ]},
        {key:'countSuffix', label:'Words after the count', type:'text', help:'e.g. \u201ccase studies\u201d'},
        {key:'viewLabel', label:'Link text on each card', type:'text'},
        {key:'nextLabel', label:'Lower section label', type:'text'},
        {key:'nextHeading', label:'Lower section heading', type:'area'},
        {key:'nextButton', label:'Button', type:'text'}
      ]},
      {key:'servicesPage', label:'Services page', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'sublabel', label:'Sub-label', type:'text'},
        {key:'heading', label:'Heading', type:'text'},
        {key:'tagline', label:'Line under the heading', type:'text'},
        {key:'lede', label:'Intro sentence', type:'area'},
        {key:'stepsLabel', label:'How it works — label', type:'text'},
        {key:'stepsSublabel', label:'How it works — sub-label', type:'text'},
        {key:'steps', label:'The three steps', type:'list', of:'group', summary:'title', fields:[
          {key:'n', label:'Number', type:'text', help:'e.g. 01'},
          {key:'title', label:'Title', type:'text'},
          {key:'text', label:'Description', type:'area'}
        ]},
        {key:'faqLabel', label:'FAQ label', type:'text'},
        {key:'faqHeading', label:'FAQ heading', type:'text'},
        {key:'faqNote', label:'FAQ note', type:'area'},
        {key:'faqButton', label:'FAQ button', type:'text'},
        {key:'ctaHeading', label:'Closing heading', type:'text'},
        {key:'ctaButton', label:'Closing button', type:'text'}
      ]},
      {key:'aboutPage', label:'About page', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'sublabel', label:'Sub-label', type:'text'},
        {key:'heading', label:'Heading', type:'text'},
        {key:'lead', label:'Opening paragraph', type:'area'},
        {key:'para1', label:'Paragraph 1', type:'area'},
        {key:'para2', label:'Paragraph 2', type:'area'},
        {key:'signoff', label:'Sign-off', type:'text'},
        {key:'peopleLabel', label:'Team label', type:'text'},
        {key:'peopleSublabel', label:'Team sub-label', type:'text'},
        {key:'peopleNote', label:'Note under the team', type:'rich', help:'Links are allowed here'},
        {key:'collage', label:'Picture wall', type:'list', of:'group', summary:'caption',
         help:'Four frames on the About page. Each caption shows under its picture.', fields:[
          {key:'img', label:'Picture', type:'image'},
          {key:'caption', label:'Caption', type:'text'}
        ]},
        {key:'valuesLabel', label:'Values label', type:'text'},
        {key:'ctaHeading', label:'Closing heading', type:'text'},
        {key:'ctaButton', label:'Closing button', type:'text'}
      ]},
      {key:'casePage', label:'Case study pages', type:'group', fields:[
        {key:'nextLabel', label:'Label above the next project', type:'text'},
        {key:'ctaLine', label:'Line above the button', type:'text'},
        {key:'ctaButton', label:'Button', type:'text'}
      ]},
      {key:'journalPage', label:'Journal page', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'sublabel', label:'Sub-label', type:'text'},
        {key:'featuredPrefix', label:'Word before the category', type:'text'},
        {key:'readMore', label:'Featured link text', type:'text'},
        {key:'readShort', label:'Card link text', type:'text'}
      ]},
      {key:'careersPage', label:'Careers page', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'sublabel', label:'Sub-label', type:'text'},
        {key:'heading', label:'Heading', type:'text'},
        {key:'para1', label:'Paragraph 1', type:'area'},
        {key:'para2', label:'Paragraph 2', type:'area'},
        {key:'image', label:'Photo', type:'image'},
        {key:'rolesLabel', label:'Open roles label', type:'text'},
        {key:'freelanceHeading', label:'Freelancers heading', type:'text'},
        {key:'freelanceText', label:'Freelancers text', type:'area'},
        {key:'openHeading', label:'Open applications heading', type:'text'},
        {key:'openText', label:'Open applications text', type:'area'},
        {key:'openButton', label:'Button', type:'text'}
      ]},
      {key:'contactPage', label:'Contact page', type:'group', fields:[
        {key:'label', label:'Label', type:'text'},
        {key:'sublabel', label:'Sub-label', type:'text'},
        {key:'heading', label:'Heading', type:'text'},
        {key:'lede', label:'Intro sentence', type:'area'},
        {key:'nameLabel', label:'Form \u2014 name box', type:'text'},
        {key:'emailFieldLabel', label:'Form \u2014 email box', type:'text'},
        {key:'messageLabel', label:'Form \u2014 message box', type:'text'},
        {key:'emailLabel', label:'Email label', type:'text'},
        {key:'socialLabel', label:'Social label', type:'text'},
        {key:'socialHandle', label:'Social handle', type:'text'},
        {key:'nextLabel', label:'“What happens next” heading', type:'text'},
        {key:'next1', label:'What happens next — 01', type:'area'},
        {key:'next2', label:'What happens next — 02', type:'area'},
        {key:'next3', label:'What happens next — 03', type:'area'},
        {key:'formNote', label:'Note under the form', type:'text'},
        {key:'notWired', label:'Shown if no Formspree ID is set', type:'text'},
        {key:'formButton', label:'Form button', type:'text'},
        {key:'doneHeading', label:'After sending — heading', type:'text'},
        {key:'doneText', label:'After sending — sentence', type:'area'},
        {key:'formspreeId', label:'Formspree form ID', type:'text',
         help:'From formspree.io — the code at the end of your form’s endpoint, e.g. xdkoglqp. Leave blank and the form will not send.'}
      ]},
      {key:'knock', label:'The corner “Get in touch”', type:'group',
       help:'The pill in the bottom-right of every page except Contact. It appears once someone scrolls past the first screen, and stays away for the rest of their visit once they close it or use it. It sends to the same place as the contact form.', fields:[
        {key:'on', label:'Show it', type:'bool'},
        {key:'label', label:'What the pill says', type:'text'},
        {key:'heading', label:'Heading when open', type:'text'},
        {key:'text', label:'Line under the heading', type:'area'},
        {key:'emailLabel', label:'Field label', type:'text'},
        {key:'button', label:'Button', type:'text'},
        {key:'alt', label:'Link to the full form', type:'text'},
        {key:'badEmail', label:'Message for a bad address', type:'text'},
        {key:'doneHeading', label:'After sending — heading', type:'text'},
        {key:'doneText', label:'After sending — sentence', type:'area'}
      ]},
      {key:'social', label:'Social links', type:'group', fields:[
        {key:'instagram', label:'Instagram URL', type:'text'},
        {key:'tiktok', label:'TikTok URL', type:'text'},
        {key:'linkedin', label:'LinkedIn URL', type:'text', help:'Leave blank to hide the link'}
      ]},
      {key:'contactEmail', label:'Contact email', type:'text'},
      {key:'meta', label:'Search listing', type:'group', fields:[
        {key:'title', label:'Page title', type:'text'},
        {key:'description', label:'Description', type:'area'}
      ]}
    ]
  },
  {
    id:'metrics', file:'content/home-metrics.json', title:'The three numbers',
    hint:'Shown on the homepage under the hero. They count up on first view.',
    shape:'list', summary:'fig',
    fields:[
      {key:'fig', label:'Figure', type:'text', help:'e.g. 30M+ or 0 → 200K'},
      {key:'lab', label:'What it measures', type:'area'}
    ]
  },
  {
    id:'cases', file:'content/case-studies.json', title:'Case studies',
    hint:'The Work page and every case-study page.',
    shape:'list', summary:'client', thumb:'card',
    fields:[
      {key:'client', label:'Client name', type:'text'},
      {key:'slug', label:'URL slug', type:'text', help:'lowercase, hyphens, no spaces'},
      {key:'featured', label:'Show on the homepage', type:'bool'},
      {key:'sector', label:'Sector', type:'text'},
      {key:'period', label:'Period', type:'text'},
      {key:'platforms', label:'Platforms', type:'text'},
      {key:'territory', label:'Territory', type:'text'},
      {key:'services', label:'Services', type:'list', of:'text'},
      {key:'card', label:'Card image', type:'image', help:'Shown on the Work page and homepage'},
      {key:'gallery', label:'Vertical content — pictures or films', type:'list', of:'media',
       help:'9:16. The first appears in the phone frame; the first four fill “The content” row. A film plays silently on a loop when it scrolls into view. Upload MP4 — the library will tell you if a file will not play for everyone.'},
      {key:'statement', label:'One-line statement', type:'text'},
      {key:'desc', label:'Short description', type:'area'},
      {key:'brief', label:'The brief', type:'rich'},
      {key:'objective', label:'The objective', type:'rich'},
      {key:'strategy', label:'The strategy', type:'rich'},
      {key:'activity', label:'What we did', type:'rich'},
      {key:'metrics', label:'Results', type:'list', of:'group', fields:[
        {key:'fig', label:'Figure', type:'text'},
        {key:'lab', label:'What it measures', type:'text'}
      ]},
      {key:'seoTitle', label:'SEO — title tag', type:'text', help:'Blank uses the name above'},
      {key:'seoDescription', label:'SEO — meta description', type:'area', help:'Blank uses the short description'},
      {key:'robots', label:'SEO — robots', type:'select', options:['index, follow','noindex, follow','index, nofollow','noindex, nofollow']},
      {key:'canonical', label:'SEO — canonical URL', type:'text', help:'Blank points at itself'},
      {key:'prev', label:'SEO — rel=prev', type:'text'},
      {key:'next', label:'SEO — rel=next', type:'text'},
      {key:'quote', label:'Client quote', type:'area'},
      {key:'quoteBy', label:'Quote attribution', type:'text'}
    ]
  },
  {
    id:'services', file:'content/services.json', title:'Services',
    hint:'The list on the Services page.',
    shape:'list', summary:'title',
    fields:[
      {key:'title', label:'Service', type:'text'},
      {key:'text', label:'Description', type:'area'},
      {key:'slug', label:'URL slug', type:'text', help:'Becomes /services/<slug>/'},
      {key:'seoTitle', label:'SEO — title tag', type:'text', help:'Blank uses the name above'},
      {key:'seoDescription', label:'SEO — meta description', type:'area', help:'Blank uses the short description'},
      {key:'robots', label:'SEO — robots', type:'select', options:['index, follow','noindex, follow','index, nofollow','noindex, nofollow']},
      {key:'canonical', label:'SEO — canonical URL', type:'text', help:'Blank points at itself'},
      {key:'prev', label:'SEO — rel=prev', type:'text'},
      {key:'next', label:'SEO — rel=next', type:'text'}
    ]
  },
  {
    id:'journal', file:'content/journal.json', title:'Journal',
    hint:'Articles. Newest first.',
    shape:'list', summary:'title', thumb:'img',
    fields:[
      {key:'title', label:'Title', type:'text'},
      {key:'slug', label:'URL slug', type:'text'},
      {key:'category', label:'Category', type:'text'},
      {key:'date', label:'Date', type:'text', help:'e.g. 12 June 2026'},
      {key:'author', label:'Author', type:'text'},
      {key:'featured', label:'Feature at the top', type:'bool'},
      {key:'img', label:'Image', type:'image'},
      {key:'excerpt', label:'Excerpt', type:'area'},
      {key:'seoTitle', label:'SEO — title tag', type:'text', help:'Blank uses the name above'},
      {key:'seoDescription', label:'SEO — meta description', type:'area', help:'Blank uses the short description'},
      {key:'robots', label:'SEO — robots', type:'select', options:['index, follow','noindex, follow','index, nofollow','noindex, nofollow']},
      {key:'canonical', label:'SEO — canonical URL', type:'text', help:'Blank points at itself'},
      {key:'prev', label:'SEO — rel=prev', type:'text'},
      {key:'next', label:'SEO — rel=next', type:'text'},
      {key:'body', label:'Article', type:'blocks',
       help:'Build the piece block by block. Add a picture wherever you want one.'}
    ]
  },
  {
    id:'team', file:'content/team.json', title:'Team',
    hint:'Who you\'ll work with, on the About page.',
    shape:'object',
    fields:[
      {key:'people', label:'People', type:'list', of:'group', summary:'name', fields:[
        {key:'name', label:'Name', type:'text'},
        {key:'role', label:'Role', type:'text'},
        {key:'bio', label:'Bio', type:'area'},
        {key:'img', label:'Photo', type:'image'},
        {key:'note', label:'Ask her about…', type:'text'},
        {key:'leads', label:'Accounts led', type:'list', of:'text'}
      ]}
    ]
  },
  {
    id:'vacancies', file:'content/vacancies.json', title:'Open roles',
    shape:'list', summary:'role',
    fields:[
      {key:'role', label:'Role', type:'text'},
      {key:'type', label:'Type', type:'text'},
      {key:'location', label:'Location', type:'text'},
      {key:'status', label:'Status', type:'text'},
      {key:'desc', label:'Description', type:'area'}
    ]
  },
  {
    id:'values', file:'content/values.json', title:'Values',
    shape:'list', summary:'t',
    fields:[
      {key:'t', label:'Value', type:'text'},
      {key:'p', label:'Description', type:'area'}
    ]
  },
  {
    id:'faq', file:'content/faq.json', title:'FAQ',
    shape:'list', summary:'q',
    fields:[
      {key:'q', label:'Question', type:'text'},
      {key:'text', label:'Answer', type:'rich'}
    ]
  },
  {
    id:'facts', file:'content/about-facts.json', title:'About — at a glance',
    hint:'Each row is a pair: label, then value.',
    shape:'list', summary:0,
    fields:[
      {key:0, label:'Label', type:'text'},
      {key:1, label:'Value', type:'text'}
    ]
  },
  {
    id:'servicedetail', file:'content/service-detail.json', title:'Service pages',
    hint:'The picture or film beside each service, and the detail underneath it.',
    shape:'keyed', thumb:'img',
    fields:[
      {key:'img', label:'Picture or film', type:'image',
       help:'Shown beside this service on the Services page and at the top of its own page. Tall shapes work best — 4:5 or 9:16.'},
      {key:'heading', label:'Main heading', type:'text', help:'What the service is, in plain words'},
      {key:'line', label:'Line under the heading', type:'area'},
      {key:'caps', label:'What it covers', type:'list', of:'text'},
      {key:'proof', label:'Case study slug', type:'text', help:'e.g. gigi-clothing'}
    ]
  },
  {
    id:'seopages', file:'content/seo.json', title:'SEO — pages',
    hint:'Title, description and indexing for each main page. Case studies, services and journal posts carry their own SEO on their own records.',
    shape:'object',
    fields:[
      {key:'pages', label:'Pages', type:'list', of:'group', summary:'name', fields:[
        {key:'name', label:'Page', type:'text'},
        {key:'path', label:'URL path', type:'text', help:'e.g. /services/ — keep the slashes'},
        {key:'title', label:'Title tag', type:'text', help:'Aim for 50–60 characters'},
        {key:'description', label:'Meta description', type:'area', help:'Aim for 140–155 characters'},
        {key:'robots', label:'Robots', type:'select', options:['index, follow','noindex, follow','index, nofollow','noindex, nofollow']},
        {key:'canonical', label:'Canonical URL', type:'text', help:'Leave blank to point at itself, which is almost always right'},
        {key:'breadcrumb', label:'Breadcrumb label', type:'text'},
        {key:'prev', label:'rel=prev URL', type:'text'},
        {key:'next', label:'rel=next URL', type:'text'}
      ]}
    ]
  },
  {
    id:'seosite', file:'content/seo.json', title:'SEO — site & schema',
    hint:'Domain, folder names, business details and which structured data to output.',
    shape:'object',
    fields:[
      {key:'site', label:'Site', type:'group', fields:[
        {key:'domain', label:'Domain', type:'text', help:'e.g. https://theglasshouse.agency — no trailing slash'},
        {key:'basePath', label:'Sub-folder', type:'text', help:'Blank for a domain root; /glasshouse-website2 on github.io'},
        {key:'titleTemplate', label:'Title template', type:'text', help:'%s is the page title'},
        {key:'defaultDescription', label:'Fallback description', type:'area'},
        {key:'shareImage', label:'Share image', type:'image'}
      ]},
      {key:'folders', label:'Folder names', type:'group',
       help:'Changes the URL of a whole section. Set up redirects before changing one.', fields:[
        {key:'work', label:'Case studies live under', type:'text'},
        {key:'services', label:'Services live under', type:'text'},
        {key:'journal', label:'Journal lives under', type:'text'}
      ]},
      {key:'organisation', label:'Business details', type:'group',
       help:'Used for the organisation structured data on every page.', fields:[
        {key:'type', label:'Type', type:'select', options:['ProfessionalService','LocalBusiness','Organization','MarketingAgency']},
        {key:'name', label:'Name', type:'text'},
        {key:'legalName', label:'Registered name', type:'text'},
        {key:'description', label:'Description', type:'area'},
        {key:'email', label:'Email', type:'text'},
        {key:'telephone', label:'Telephone', type:'text'},
        {key:'street', label:'Street', type:'text'},
        {key:'city', label:'City', type:'text'},
        {key:'region', label:'Region', type:'text'},
        {key:'postcode', label:'Postcode', type:'text'},
        {key:'country', label:'Country code', type:'text', help:'e.g. GB'},
        {key:'priceRange', label:'Price range', type:'text', help:'e.g. \u00a3\u00a3'},
        {key:'foundingDate', label:'Founded', type:'text', help:'e.g. 2021'}
      ]},
      {key:'schema', label:'Structured data', type:'group', fields:[
        {key:'organisation', label:'Business schema on every page', type:'bool'},
        {key:'breadcrumbs', label:'Breadcrumb schema', type:'bool'},
        {key:'services', label:'Service schema on service pages', type:'bool'},
        {key:'caseStudies', label:'CreativeWork schema on case studies', type:'bool'},
        {key:'articles', label:'Article schema on journal posts', type:'bool'},
        {key:'faq', label:'FAQ schema on the services page', type:'bool'},
        {key:'product', label:'Also mark services as Product', type:'bool',
         help:'Off by default. You sell services, and Product markup on a non-product can be flagged as misleading.'},
        {key:'productCurrency', label:'Product currency', type:'text'}
      ]}
    ]
  },
  {
    id:'seoredirects', file:'content/seo.json', title:'SEO — redirects',
    hint:'Point an old address at a new one. On GitHub Pages these are instant client-side redirects with a canonical, not true 301s \u2014 moving to Cloudflare Pages or Netlify would make them real 301s with no other change.',
    shape:'object',
    fields:[
      {key:'redirects', label:'Redirects', type:'list', of:'group', summary:'from', fields:[
        {key:'from', label:'Old path', type:'text', help:'e.g. /old-services/'},
        {key:'to', label:'Goes to', type:'text', help:'e.g. /services/ or a full https:// address'},
        {key:'note', label:'Why', type:'text'}
      ]}
    ]
  },
  {
    id:'seorobots', file:'content/seo.json', title:'SEO — robots.txt',
    hint:'Served at /robots.txt. {{SITEMAP}} is replaced with the real sitemap address when the site builds.',
    shape:'object',
    fields:[
      {key:'robotsTxt', label:'robots.txt', type:'rich'}
    ]
  },
  {
    id:'images', file:'content/images.json', title:'Pictures & film',
    hint:'Upload everything here, then pick it on whichever page you want it. Alt text is written once per picture and used everywhere it appears. Renaming a file updates every page that uses it.',
    shape:'map'
  }
];
