const {root,section}=document.documentElement.dataset;
const target=document.getElementById('destination');
const fragment=location.hash.slice(1);
const map=routes[section];
if(Object.hasOwn(map,fragment))target.href=root+map[fragment];
location.replace(target.href);
