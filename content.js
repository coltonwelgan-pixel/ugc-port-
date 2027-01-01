// Edit this file to manage the public portfolio without changing the layout.
// Only publish approved, accurate statistics and client work.
window.PORTFOLIO = {
  views: '7M+',
  brandsCount: '12+',
  email: 'welgancreative@gmail.com',
  socials: {
    creator: [],
    personal: [
      {name:'Instagram', url:'https://www.instagram.com/coltonwelgan.mp4/'},
      {name:'TikTok', url:'https://www.tiktok.com/@coltonwelgan.mp4'}
    ] // Add YouTube when confirmed.
  },
  brandGroups: [
    {name:'AI & software', brands:[
      {name:'Replit', logo:'replit-logo.svg', background:'#f0ebe3', caseId:'results-replit'},
      {name:'OpenArt', logo:'openart-logo.png', background:'#000', caseId:'results-openart'},
      {name:'Higgsfield', logo:'higgsfield-logo.png', background:'#d1fe17'},
      {name:'Anara', logo:'anara-logo.png', background:'#000'}
    ]},
    {name:'Finance & investing', brands:[
      {name:'Involio', logo:'involio-logo.svg', background:'#111'},
      {name:'Kalshi', logo:'kalshi-logo.svg', background:'#00d9a6'}
    ]},
    {name:'Health & wellness', brands:[
      {name:'Neuro Gum', logo:'neuro-logo.svg', background:'#fff'},
      {name:'Promix', logo:'assets/promix-logo.webp', background:'#e9ddc8'},
      {name:'The Absorption Company', logo:'assets/absorption-company-logo.png', background:'#231f20'}
    ]},
    {name:'Fashion & activewear', brands:[
      {name:'Runnr Activewear', logo:'runnr-logo.png', background:'#000'},
      {name:'Legend London', logo:'legend-london-logo.jpg', background:'#f2f2f2'}
    ]},
    {name:'Travel & lifestyle', brands:[
      {name:'Triips.com', logo:'triips-logo.svg', background:'#111'}
    ]}
  ],
  // Existing videos confirmed as organic; brand labels are not yet confirmed.
  // Set type to 'performance' or 'organic'; add a brand, industry, title, angle or verified result.
  // To add an uploaded MP4 use {src:'assets/example.mp4',poster:'assets/example.jpg',type:'performance',brand:'Brand',industry:'Health & wellness',title:'Creative title'}.
  videos: [
    ...['1216666661','1216667040','1216668147','1216668267','1216668352','1216668460','1216669187','1216669230'].map((vimeo,i)=>({vimeo,type:'organic',title:'Client creative',previewFrame:i<4?i:null}))
  ],
  personalVideos:[{src:'assets/personal-brand.mp4',poster:'assets/personal-poster.jpg',title:'Personal brand video'}],
  cases:[
    {id:'results-replit',brand:'Replit',logo:'replit-logo.svg',background:'#f0ebe3',type:'Organic UGC',views:'1,369,000',followers:'0 → 5K',period:'in one month',date:'August 1, 2026',objective:'Show how people can turn an app idea into a working project with Replit.',strategy:'Real build sessions, hook-led demonstrations of speed and simplicity, and practical use cases for builders and non-coders.',proof:'instagram-growth.jpg',proofAlt:'Replit campaign Instagram analytics showing 5,072 followers and 1.3M views in the last 30 days.'},
    {id:'results-openart',brand:'OpenArt',logo:'openart-logo.png',background:'#000',type:'Organic UGC',views:'377,000',followers:'0 → 2K',period:'in under one month',date:'August 2, 2026',objective:'Demonstrate the range of OpenArt’s generative AI tools through real creative workflows.',strategy:'Use-case-driven videos, from AI-assisted video direction to generated property walkthroughs, highlighting what creators can actually make.',proof:'openart-growth.jpg',proofAlt:'OpenArt campaign Instagram analytics showing 2,002 followers and 365.5K views in the last 30 days.'}
  ],
  testimonials:[],
  introduction:null, // Optional future intro video: {src:'assets/intro.mp4',poster:'assets/intro.jpg'}
  venture:{status:'In development · Coming soon',title:'An events company.',description:'I want to bring founders, creators and marketers together in person. My experience in events showed me how much can come from putting the right people in a room. I’m working toward building that for myself. More soon.'}
};
