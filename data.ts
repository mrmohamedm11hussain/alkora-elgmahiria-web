import type {League,Club,Player,Match,Pos} from './types'
const L=(id:string,nameAr:string,nameEn:string,region:string,tier:League['tier']):League=>({id,slug:id,nameAr,nameEn,region,tier})
export const LEAGUES:League[]=[
L('egy-pl','الدوري المصري','Egyptian Premier League','مصر','domestic'),
L('egy-pro','دوري المحترفين','Egyptian Second Division A','مصر','domestic'),
L('caf-cl','دوري أبطال أفريقيا','CAF Champions League','أفريقيا','continental'),
L('epl','الدوري الإنجليزي','Premier League','إنجلترا','european'),
L('laliga','الدوري الإسباني','La Liga','إسبانيا','european'),
L('seriea','الدوري الإيطالي','Serie A','إيطاليا','european'),
L('bundesliga','الدوري الألماني','Bundesliga','ألمانيا','european'),
L('ligue1','الدوري الفرنسي','Ligue 1','فرنسا','european')]
const C=(id:string,leagueId:string,nameAr:string,nameEn:string,color:string,foundedYear:number,stadium:string,coach:string,captainName:string,trophiesCount:number,eg:boolean):Club=>
({id,slug:id,leagueId,nameAr,nameEn,color,foundedYear,stadium,coach,captainName,trophiesCount,isEgyptianClub:eg})
export const CLUBS:Club[]=[
C('ahly','egy-pl','الأهلي','Al Ahly','#C8102E',1907,'ستاد القاهرة الدولي','غير محدد','محمد الشناوي',150,true),
C('zamalek','egy-pl','الزمالك','Zamalek','#E8E8E8',1911,'ستاد القاهرة الدولي','غير محدد','عمر جابر',80,true),
C('pyramids','egy-pl','بيراميدز','Pyramids FC','#1E90FF',2008,'ستاد 30 يونيو','غير محدد','غير محدد',7,true),
C('ismaily','egy-pro','الإسماعيلي','Ismaily SC','#F5C400',1924,'ستاد الإسماعيلية','أيمن الجمل','عماد حمدي',6,true),
C('tanta','egy-pro','طنطا','Tanta SC','#2E7D32',1936,'ستاد طنطا','غير محدد','غير محدد',0,true),
C('aswan','egy-pro','أسوان','Aswan SC','#0E7490',1961,'ستاد أسوان','غير محدد','غير محدد',0,true),
C('liverpool','epl','ليفربول','Liverpool FC','#C8102E',1892,'أنفيلد','آرني سلوت','فيرجيل فان دايك',69,false),
C('mancity','epl','مانشستر سيتي','Manchester City','#6CABDD',1880,'الاتحاد','بيب جوارديولا','غير محدد',33,false),
C('realmadrid','laliga','ريال مدريد','Real Madrid','#E5E7EB',1902,'سانتياجو برنابيو','غير محدد','غير محدد',100,false),
C('barcelona','laliga','برشلونة','FC Barcelona','#A50044',1899,'سبوتيفاي كامب نو','هانزي فليك','غير محدد',78,false),
C('inter','seriea','إنتر ميلان','Inter Milan','#0B3D91',1908,'سان سيرو','غير محدد','غير محدد',46,false),
C('bayern','bundesliga','بايرن ميونخ','Bayern Munich','#DC052D',1900,'أليانز أرينا','فينسنت كومباني','غير محدد',77,false),
C('psg','ligue1','باريس سان جيرمان','Paris Saint-Germain','#004170',1970,'حديقة الأمراء','لويس إنريكي','غير محدد',50,false),
C('nantes','ligue1','نانت','FC Nantes','#F5D000',1943,'لا بوجوار','غير محدد','غير محدد',13,false)]
const P=(id:string,nameAr:string,nameEn:string,clubId:string,position:Pos,shirtNumber:number,isEgyptian:boolean,s:number[]):Player=>
({id,slug:id,nameAr,nameEn,clubId,position,shirtNumber,isEgyptian,stats:{appearances:s[0],goals:s[1],assists:s[2],minutes:s[3],rating:s[4]}})
export const PLAYERS:Player[]=[
P('salah','محمد صلاح','Mohamed Salah','liverpool','FWD',11,true,[22,14,11,1910,7.9]),
P('marmoush','عمر مرموش','Omar Marmoush','mancity','FWD',7,true,[20,11,6,1580,7.6]),
P('mostafa-mohamed','مصطفى محمد','Mostafa Mohamed','nantes','FWD',9,true,[19,8,2,1490,7.1]),
P('shenawy','محمد الشناوي','Mohamed El Shenawy','ahly','GK',1,true,[16,0,0,1440,7.4]),
P('emam-ashour','إمام عاشور','Emam Ashour','ahly','MID',28,true,[17,5,7,1380,7.5]),
P('zizo','أحمد سيد زيزو','Ahmed Sayed Zizo','zamalek','FWD',10,true,[16,7,5,1290,7.3]),
P('omar-gaber','عمر جابر','Omar Gaber','zamalek','DEF',23,true,[15,1,2,1310,7.0]),
P('ibrahim-adel','إبراهيم عادل','Ibrahim Adel','pyramids','FWD',11,true,[17,6,4,1260,7.2]),
P('ramadan-sobhy','رمضان صبحي','Ramadan Sobhy','pyramids','MID',10,true,[15,4,5,1190,7.2]),
P('emad-hamdy','عماد حمدي','Emad Hamdy','ismaily','MID',8,true,[15,1,2,1210,7.1]),
P('haaland','إيرلينغ هالاند','Erling Haaland','mancity','FWD',9,false,[21,19,4,1830,8.1]),
P('mbappe','كيليان مبابي','Kylian Mbappé','realmadrid','FWD',10,false,[21,17,5,1790,8.0])]
const T=(iso:string)=>iso
export const MATCHES:Match[]=[
{id:'m1',leagueId:'egy-pl',round:'الجولة 17',kickoffIso:T('2026-12-17T20:00:00+02:00'),status:'finished',homeClubId:'ahly',awayClubId:'zamalek',homeScore:2,awayScore:1,venue:'ستاد القاهرة الدولي',events:[
{minute:12,type:'goal',playerName:'إمام عاشور',clubId:'ahly'},{minute:38,type:'yellow_card',playerName:'عمر جابر',clubId:'zamalek'},
{minute:55,type:'goal',playerName:'أحمد سيد زيزو',clubId:'zamalek'},{minute:63,type:'sub',playerName:'تبديل مزدوج',clubId:'ahly'},{minute:84,type:'goal',playerName:'لاعب الأهلي',clubId:'ahly'}]},
{id:'m2',leagueId:'epl',round:'الجولة 17',kickoffIso:T('2026-12-18T17:30:00+02:00'),status:'live',minute:63,homeClubId:'liverpool',awayClubId:'mancity',homeScore:1,awayScore:1,venue:'أنفيلد',events:[
{minute:9,type:'goal',playerName:'محمد صلاح',clubId:'liverpool'},{minute:27,type:'yellow_card',playerName:'لاعب سيتي',clubId:'mancity'},{minute:41,type:'goal',playerName:'عمر مرموش',clubId:'mancity'},{minute:58,type:'sub',playerName:'تبديل',clubId:'liverpool'}]},
{id:'m3',leagueId:'egy-pro',round:'الجولة 17',kickoffIso:T('2026-12-18T14:30:00+02:00'),status:'finished',homeClubId:'ismaily',awayClubId:'tanta',homeScore:1,awayScore:0,venue:'ستاد الإسماعيلية',events:[
{minute:67,type:'goal',playerName:'لاعب الإسماعيلي',clubId:'ismaily'},{minute:79,type:'yellow_card',playerName:'عماد حمدي',clubId:'ismaily'}]},
{id:'m4',leagueId:'egy-pl',round:'الجولة 18',kickoffIso:T('2026-12-21T19:00:00+02:00'),status:'upcoming',homeClubId:'pyramids',awayClubId:'ahly',homeScore:null,awayScore:null,venue:'ستاد 30 يونيو',events:[]},
{id:'m5',leagueId:'laliga',round:'الجولة 17',kickoffIso:T('2026-12-20T22:00:00+02:00'),status:'upcoming',homeClubId:'realmadrid',awayClubId:'barcelona',homeScore:null,awayScore:null,venue:'سانتياجو برنابيو',events:[]},
{id:'m6',leagueId:'ligue1',round:'الجولة 17',kickoffIso:T('2026-12-22T21:45:00+02:00'),status:'upcoming',homeClubId:'psg',awayClubId:'nantes',homeScore:null,awayScore:null,venue:'حديقة الأمراء',events:[]}]
export const HEADLINES=[
'صلاح ومرموش في قمة إنجليزية مشتعلة: تابع التفاصيل لحظة بلحظة',
'الأهلي يتقدم في ديربي القاهرة ويعزز صدارته',
'الإسماعيلي يحسم مواجهة طنطا بهدف قبل النهاية بربع ساعة',
'الكلاسيكو الإسباني يوم الأحد: توقّع النتيجة واجمع النقاط']
export function standings(leagueId:string){
const ids=leagueId==='caf-cl'?['ahly','zamalek','pyramids']:CLUBS.filter(c=>c.leagueId===leagueId).map(c=>c.id)
return ids.map((id,i)=>{const w=Math.max(2,11-i*3),d=3,l=Math.max(0,16-w-d);return{id,p:w+d+l,w,d,l,gd:(28-i*6)-(9+i*5),pts:w*3+d}}).sort((a,b)=>b.pts-a.pts)}
/** 3 نقاط للنتيجة الدقيقة، ونقطة لتوقع الفائز/التعادل */
export function score(p:[number,number],m:Match){
if(m.status!=='finished'||m.homeScore==null||m.awayScore==null)return 0
if(p[0]===m.homeScore&&p[1]===m.awayScore)return 3
return Math.sign(p[0]-p[1])===Math.sign(m.homeScore-m.awayScore)?1:0}
