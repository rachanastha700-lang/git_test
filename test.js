// Topic: Strings
const string="Consistency is key";
console.log(string);
const badstring=string;
console.log(badstring);

const backtick=`backticks are oK`;
console.log(backtick);
const singquote='single quotes are ok too';
console.log(singquote);

console.log(`${backtick} and ${singquote}`);

combine=`${backtick}, ${singquote}`;
console.log(combine);

console.log(backtick + " and also " + singquote);
console.log(backtick.concat(" and aLso ", singquote));

const song=`mesmerizer`;
const score=9.78;
const maxscore=10;
console.log(`i really like the song ${song}, i give it a score of ${(score/maxscore)*100}% ! !`);

// problem with quotation marks
const goodQuotes1 = 'She said "I think so!"'; 
const goodQuotes2 = `She said "I'm not going in there!"`;
const bigmouth = 'I\'ve got no right to take my place…';
console.log(bigmouth);

const num=123;
const convert=String(num);
console.log(convert);

const str="123cm";
const convertt=Number(str);
console.log(typeof(convertt));
console.log(convertt);

let text="a character"; // charater counting is 0,1,2,3,4,5,6,7...
console.log(text.charAt(3));
console.log(text.charCodeAt(3));
console.log(text.codePointAt(3));
console.log(text.at(3));
console.log(text[0]);
console.log(text.slice(2,7));
console.log(text.slice(2));
console.log(text.slice(-9));
console.log(text.substring(2,5)); // substring() is similar to slice() but substring takes -ve numbers as 0 position
console.log(text.toUpperCase());
console.log(text.isWellFormed()); //-->true
console.log(text.trim()); // removes gap in front and at the back of the string
console.log(text.trimStart());
console.log(text.trimEnd());
let text2 = "5";
let padded = text2.padStart(4,"0");
console.log(padded);
let paddedend = text2.padEnd(4,0);
console.log(paddedend);

//repeat
let repeat=`hello world`;
console.log(repeat.repeat(2));

//replace
let replacetext = "i am happy";
console.log(replacetext);
console.log(replacetext.replace("happy", "sad")); // only replaces the first match
let test="please visit Microsoft";
console.log(test.replace(/MICROSOFT/i, "W3School")); // putting /i flag(insensitive) replaces case insensitive like caapital letters not working in this case
let test2= "i like ramen,ramen and ramen";
console.log(test2.replace(/ramen/g, "icecream")); // flag /g replaces all matches
console.log(test2.replaceAll("ramen","udon")); // or u can use replaceAll

let arr = "a,b,c|d,e,f";
const myArray = arr.split("|");
console.log(myArray);




