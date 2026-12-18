(function(root,factory){const value=factory();if(typeof module==='object'&&module.exports)module.exports=value;else root.NOMA=value;})(typeof window!=='undefined'?window:globalThis,function(){
const categories=['Maison','Tech','Lifestyle','Voyage'];
const products=[
{id:'luma',name:'Lampe nomade Luma',category:'Maison',price:3990,image:'assets/luma.webp',color:'Ivoire',description:'Une lumière douce, pensée pour accompagner vos soirées. Son format compact et sa silhouette intemporelle trouvent leur place sur une table, un bureau ou une étagère.'},
{id:'echo',name:'Casque sans fil Echo',category:'Tech',price:5990,image:'assets/echo.webp',color:'Noir',description:'Un casque au design épuré pour vos moments de concentration, vos trajets et vos playlists préférées.'},
{id:'flow',name:'Gourde Flow',category:'Lifestyle',price:2990,image:'assets/flow.webp',color:'Sauge',description:'Une gourde réutilisable à emporter partout. Sa poignée intégrée et sa finition mate s’adaptent à votre quotidien.'},
{id:'orbit',name:'Sac bandoulière Orbit',category:'Voyage',price:3490,image:'assets/orbit.webp',color:'Sable',description:'Un sac compact pour garder vos essentiels à portée de main, du trajet quotidien au week-end improvisé.'},
{id:'dock',name:'Support téléphone Dock',category:'Tech',price:2490,image:'assets/dock.webp',color:'Noir',description:'Un support de bureau minimaliste pour garder votre téléphone accessible, sans encombrer votre espace.'},
{id:'mist',name:'Diffuseur Mist',category:'Maison',price:4490,image:'assets/mist.webp',color:'Crème',description:'Une silhouette en céramique texturée qui s’intègre naturellement à votre intérieur.'},
{id:'pack',name:'Organiseurs de voyage Pack',category:'Voyage',price:3290,image:'assets/pack.webp',color:'Anthracite',description:'Des organiseurs pour structurer votre valise et retrouver facilement vos affaires en déplacement.'},
{id:'steam',name:'Défroisseur Steam',category:'Lifestyle',price:4990,image:'assets/steam.webp',color:'Crème',description:'Un format compact pour prendre soin de vos vêtements à la maison ou en déplacement.'},
{id:'amber',name:'Photophore Amber',category:'Maison',price:1990,image:'assets/amber.webp',color:'Ambre',description:'Du verre ambré et une forme délicate pour rendre l’ambiance de votre intérieur plus chaleureuse.'}
];
return {categories,products,shipping:590,freeShipping:7900};
});
