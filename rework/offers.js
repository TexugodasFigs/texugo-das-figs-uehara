// Offers never change a price; they compare the full price of two products.
export function upgradeOffers(current,products){
 if(!current||current.id==='combo-sonoro')return [];
 const lookup=id=>products.find(p=>p.id===id);
 const choices=[];
 if(current.id!=='premium'&&!current.soundEnabled){
  const categorySound=lookup(current.id+'-som');
  if(categorySound)choices.push(categorySound);
  else {const classic=lookup('premium');if(classic)choices.push(classic);}
 }
 const complete=lookup('combo-sonoro');if(complete)choices.push(complete);
 return choices.filter(p=>p.id!==current.id&&Number.isSafeInteger(p.amountCents)&&p.amountCents>current.amountCents)
  .map(p=>({...p,extraCents:p.amountCents-current.amountCents}));
}
