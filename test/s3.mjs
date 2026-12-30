export default async({snap,at})=>{let i=0;for(const[s,u]of [[130,-3],[330,0],[560,1],[900,0]]){await at(s,{u,clean:1,seed:1});await snap('p'+i++)}}
