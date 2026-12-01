// Quarterly review supplied on 1 December. Append questions to retain prior IDs.
featuredTopics.push({id:'math-term',name:'Repaso trimestral de Matemáticas',desc:'Numeración, cálculo, potencias, fracciones y problemas del trimestre.',icon:'½',slug:'repaso-trimestral',subject:'mathematics',color:'#398d83',soft:'#e9f6f1',featured:true});
function termNumber(word,answer,explanation,settings={}){numericQuestion('math-term','Calcula y escribe el resultado.',word,answer,explanation);Object.assign(bank[bank.length-1],{type:'number',inputHint:'Escribe un número entero, sin unidades. Puedes separar los millares con puntos o espacios.',...settings})}
[
 ['608.492','600.000 + 8.000 + 400 + 90 + 2','600.000 + 80.000 + 400 + 90 + 2'],
 ['3.450.715','3.000.000 + 400.000 + 50.000 + 700 + 10 + 5','3.000.000 + 400.000 + 5.000 + 700 + 10 + 5']
].forEach(([w,a,b])=>add('math-term','Elige la descomposición correcta.',w,[a,b],a,`${a} = ${w}. Cada cifra aporta su valor según su posición.`));
[
 ['608.492','Seiscientos ocho mil cuatrocientos noventa y dos','Seiscientos ochenta mil cuatrocientos noventa y dos'],
 ['3.450.715','Tres millones cuatrocientos cincuenta mil setecientos quince','Tres millones cuatrocientos cinco mil setecientos quince']
].forEach(([w,a,b])=>add('math-term','¿Cómo se lee este número?',w,[a,b],a,`${w} se lee: ${a.toLowerCase()}.`));
[
 ['54.876 + 19.458',74334,'Sumamos por columnas, teniendo en cuenta las llevadas: 54.876 + 19.458 = 74.334.','54876 + 19458'],
 ['80.320 − 36.745',43575,'Restamos con llevadas: 80.320 − 36.745 = 43.575. Comprobación: 43.575 + 36.745 = 80.320.','80320 - 36745'],
 ['4.629 × 57',263853,'4.629 × 50 = 231.450; 4.629 × 7 = 32.403; sumamos 263.853.','4629 * 57'],
 ['64.512 ÷ 24',2688,'2.688 × 24 = 64.512, así que el cociente es 2.688 y el resto es 0.','64512 / 24'],
 ['45 − 6 × 4 + 18 ÷ 3',27,'6 × 4 = 24 y 18 ÷ 3 = 6; después 45 − 24 + 6 = 27.','45 - 6 * 4 + 18 / 3'],
 ['(32 + 16) ÷ 6 + 5 × 3',23,'32 + 16 = 48; 48 ÷ 6 = 8 y 5 × 3 = 15; 8 + 15 = 23.','(32 + 16) / 6 + 5 * 3'],
 ['100 − (14 × 3 + 8) ÷ 5',90,'14 × 3 + 8 = 42 + 8 = 50; 50 ÷ 5 = 10; 100 − 10 = 90.','100 - (14 * 3 + 8) / 5']
].forEach(([w,a,e,expression])=>termNumber(w,a,e,{auditExpression:expression}));
[[5,3],[3,4],[10,5],[2,4]].forEach(([base,exponent])=>{
 const power=`${base} elevado a ${exponent}`,factors=Array(exponent).fill(String(base)).join(' × '),answer=base**exponent;
 termNumber(power,answer,`${power} significa ${factors} = ${formatNumber(answer)}.`,{prompt:'Calcula el valor de la potencia.',auditExpression:`${base} ** ${exponent}`});
 termNumber(`La base de ${power}`,base,`La base es ${base}: es el número que se repite como factor.`,{prompt:'Escribe la base de la potencia.'});
 termNumber(`El exponente de ${power}`,exponent,`El exponente es ${exponent}: indica cuántas veces aparece la base como factor.`,{prompt:'Escribe el exponente de la potencia.'});
 add('math-term','¿Qué producto representa la potencia?',power,[factors,Array(exponent).fill(String(base)).join(' + '),`${base} × ${exponent}`],factors,`Una potencia repite la base como factor, no como sumando: ${factors}.`);
});
function termFraction(word,n,d,explanation,settings={}){const g=fractionGcd(n,d),answer=d/g===1?String(n/g):`${n/g}/${d/g}`;add('math-term','Calcula y simplifica la fracción hasta que sea irreducible.',word,[answer],answer,explanation);Object.assign(bank[bank.length-1],{type:'text',fraction:{n:n/g,d:d/g,requireReduced:true},inputHint:'Escribe una fracción irreducible como 3/4, o un entero si el resultado es exacto. Se permiten espacios alrededor de /.',...settings})}
termFraction('24/36',2,3,'Dividimos numerador y denominador entre 12: 24/36 = 2/3.',{prompt:'Simplifica hasta obtener la fracción irreducible.'});
[[2,6,10],[3,9,15]].forEach(([factor,n,d])=>{add('math-term',`Amplifica 3/5 multiplicando numerador y denominador por ${factor}.`,'Escribe la fracción obtenida.',[`${n}/${d}`],`${n}/${d}`,`3 × ${factor} = ${n} y 5 × ${factor} = ${d}: obtenemos ${n}/${d}.`);Object.assign(bank[bank.length-1],{type:'text',fraction:{n,d,exact:true},inputHint:'Escribe numerador/denominador sin simplificar: en esta tarea se pide amplificar.'})});
add('math-term','¿Son equivalentes estas fracciones?','4/6 y 10/15',['Sí','No'],'Sí','Multiplicamos en cruz: 4 × 15 = 60 y 6 × 10 = 60. Son equivalentes.');
[[7,9,4,9],[5,8,5,12],[2,3,3,5]].forEach(([a,b,c,d])=>add('math-term','Compara las fracciones. ¿Qué signo falta?',`${a}/${b} ___ ${c}/${d}`,['>','<','='],a*d>c*b?'>':a*d<c*b?'<':'=',`Comparamos productos cruzados: ${a} × ${d} = ${a*d}; ${c} × ${b} = ${c*b}.`,));
[
 ['5/12 + 4/12',3,4,'5/12 + 4/12 = 9/12 = 3/4.',5,12,4,12,'+'],['11/15 − 6/15',1,3,'11/15 − 6/15 = 5/15 = 1/3.',11,15,6,15,'-'],
 ['2/3 + 1/4',11,12,'2/3 = 8/12 y 1/4 = 3/12; sumamos 11/12.',2,3,1,4,'+'],['5/6 − 1/4',7,12,'5/6 = 10/12 y 1/4 = 3/12; restamos 7/12.',5,6,1,4,'-'],
 ['3/5 × 2/9',2,15,'Multiplicamos en línea: 6/45; simplificamos entre 3 y obtenemos 2/15.',3,5,2,9,'*'],['4/7 × 3/8',3,14,'Multiplicamos: 12/56; simplificamos entre 4 y obtenemos 3/14.',4,7,3,8,'*'],
 ['3/4 ÷ 2/5',15,8,'Multiplicamos por la inversa: 3/4 × 5/2 = 15/8.',3,4,2,5,'/'],['6/10 ÷ 3/5',1,1,'6/10 × 5/3 = 30/30 = 1.',6,10,3,5,'/']
].forEach(([w,n,d,e,a,b,c,f,op])=>termFraction(w,n,d,e,{auditFraction:{a,b,c,d:f,op}}));
const oilContext='Una cooperativa produce 14.580 botellas. Cada caja contiene 36 botellas. Vende 280 cajas a 48 € cada una.';
termNumber('¿Cuánto dinero recauda por las 280 cajas?',13440,'280 × 48 = 13.440 €. El precio es por caja, no por botella.',{prompt:oilContext,auditExpression:'280 * 48'});
termNumber('¿Cuántas botellas se han vendido?',10080,'280 cajas × 36 botellas = 10.080 botellas vendidas.',{prompt:oilContext,auditExpression:'280 * 36'});
termNumber('¿Cuántas botellas quedan sin vender?',4500,'Vendidas: 280 × 36 = 10.080. Restan 14.580 − 10.080 = 4.500 botellas.',{prompt:oilContext,auditExpression:'14580 - 280 * 36'});
const gardenContext='Un huerto dedica 1/3 del terreno a tomates y 2/5 a lechugas, en zonas distintas.';
termFraction('¿Qué fracción total está plantada?',11,15,'1/3 + 2/5 = 5/15 + 6/15 = 11/15.',{prompt:gardenContext,auditFraction:{a:1,b:3,c:2,d:5,op:'+'}});
termFraction('¿Qué fracción del terreno queda libre?',4,15,'El total es 15/15. Restamos lo plantado: 15/15 − 11/15 = 4/15.',{prompt:gardenContext,auditFraction:{a:1,b:1,c:11,d:15,op:'-'}});
