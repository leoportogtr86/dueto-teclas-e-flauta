// Digitações principais: Yamaha, Soprano recorder (Baroque) fingering chart.
// 0=aberto; 1=fechado; h=apenas um dos dois orifícios fechado; v=fresta no polegar.
export const patterns = [
'11111111','1111111h','11111110','111111h0','11111100','11111011','11110110',
'11110000','111011h0','11100000','11011000','11000000','10100000','01100000',
'00100000','00111110','v1111100','v1111010','v1110100','v1110000','v1101000',
'v1100000','v1101110','v1101100','v1001100','v1011101','v1011010'];
export const solfege=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'];
export const letters=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
export const flats={1:'Ré♭',3:'Mi♭',6:'Sol♭',8:'Lá♭',10:'Si♭'};
export const naturals=[0,2,4,5,7,9,11];
export const freq=m=>440*2**((m-69)/12);
export const noteName=m=>solfege[m%12];
export const scientific=m=>letters[m%12]+(Math.floor(m/12)-1);
export function mapNote(m){let n=m;while(n<72)n+=12;while(n>98)n-=12;return n;}
export const songs=[
{id:'three',name:'Si, Lá e Sol',desc:'Primeiros passos · só a mão esquerda',notes:[83,81,79,81,83,83,83,81,81,81,83,81,79],beats:[1,1,2,1,1,1,2,1,1,2,1,1,3]},
{id:'star',name:'Brilha, brilha, estrelinha',desc:'Tradicional · comece devagar',notes:[72,72,79,79,81,81,79,77,77,76,76,74,74,72,79,79,77,77,76,76,74,79,79,77,77,76,76,74,72,72,79,79,81,81,79,77,77,76,76,74,74,72],beats:Array.from({length:42},(_,i)=>i%7===6?2:1)},
{id:'joy',name:'Ode à alegria',desc:'Beethoven · trecho em Dó maior',notes:[76,76,77,79,79,77,76,74,72,72,74,76,76,74,74,76,76,77,79,79,77,76,74,72,72,74,76,74,72,72],beats:Array.from({length:30},(_,i)=>[14,29].includes(i)?2:1)},
{id:'scale',name:'Escada de Dó',desc:'Suba e desça uma oitava',notes:[72,74,76,77,79,81,83,84,83,81,79,77,76,74,72],beats:Array(15).fill(1)}];
