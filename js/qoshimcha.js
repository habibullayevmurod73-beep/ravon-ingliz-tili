/* Noto'g'ri fe'llar va erkin suhbat mavzulari */
window.FELLAR = `be was/were been boʻlmoq
become became become aylanmoq
begin began begun boshlamoq
break broke broken sindirmoq
bring brought brought olib_kelmoq
build built built qurmoq
buy bought bought sotib_olmoq
catch caught caught ushlab_olmoq
choose chose chosen tanlamoq
come came come kelmoq
cost cost cost turmoq_(narx)
cut cut cut kesmoq
do did done qilmoq
draw drew drawn chizmoq
drink drank drunk ichmoq
drive drove driven haydamoq
eat ate eaten yemoq
fall fell fallen yiqilmoq
feel felt felt his_qilmoq
fight fought fought urishmoq
find found found topmoq
fly flew flown uchmoq
forget forgot forgotten unutmoq
get got got olmoq
give gave given bermoq
go went gone bormoq
grow grew grown oʻsmoq
have had had ega_boʻlmoq
hear heard heard eshitmoq
hide hid hidden yashirmoq
hit hit hit urmoq
hold held held ushlamoq
hurt hurt hurt ogʻritmoq
keep kept kept saqlamoq
know knew known bilmoq
learn learned learned oʻrganmoq
leave left left ketmoq
lend lent lent qarz_bermoq
let let let ruxsat_bermoq
lose lost lost yoʻqotmoq
make made made yasamoq
mean meant meant anglatmoq
meet met met uchrashmoq
pay paid paid toʻlamoq
put put put qoʻymoq
read read read oʻqimoq
ride rode ridden minmoq
ring rang rung jiringlamoq
rise rose risen koʻtarilmoq
run ran run yugurmoq
say said said demoq
see saw seen koʻrmoq
sell sold sold sotmoq
send sent sent joʻnatmoq
show showed shown koʻrsatmoq
sing sang sung kuylamoq
sit sat sat oʻtirmoq
sleep slept slept uxlamoq
speak spoke spoken gapirmoq
spend spent spent sarflamoq
stand stood stood tik_turmoq
steal stole stolen oʻgʻirlamoq
swim swam swum suzmoq
take took taken olmoq
teach taught taught oʻqitmoq
tell told told aytmoq
think thought thought oʻylamoq
throw threw thrown otmoq
understand understood understood tushunmoq
wake woke woken uygʻonmoq
wear wore worn kiymoq
win won won yutmoq
write wrote written yozmoq`.split('\n').map(x => { const a = x.split(' '); return [a[0], a[1], a[2], a[3].replace(/_/g, ' ')]; });

// Erkin gapirish: [savol, tarjima, boshlash uchun iboralar]
window.GAPLAR = {
  A1: [
    ['Tell me about yourself.', 'Oʻzingiz haqingizda gapirib bering.', "My name is… | I'm from… | I'm a… | I like…"],
    ['Describe your family.', 'Oilangizni tasvirlang.', 'I have… | My mother is… | We live in…'],
    ['What do you do every day?', 'Har kuni nima qilasiz?', 'I get up at… | Then I… | In the evening I…'],
    ['Describe your home.', 'Uyingizni tasvirlang.', 'There is… | There are… | My room is…'],
    ['What food do you like?', 'Qanday ovqatni yoqtirasiz?', "I like… | I don't like… | My favourite food is…"],
    ['What can you do well?', 'Nimani yaxshi qila olasiz?', "I can… | I can't… | I want to learn…"]],
  A2: [
    ['What did you do last weekend?', 'Oʻtgan dam olish kuni nima qildingiz?', 'On Saturday I… | Then we… | Finally…'],
    ['What are your plans for next year?', 'Kelasi yilga rejalaringiz qanday?', "I'm going to… | I hope… | I think I will…"],
    ['Compare your city with another city.', 'Shahringizni boshqa shahar bilan taqqoslang.', '…is bigger than… | It is more… | The best thing is…'],
    ['Describe the best trip of your life.', 'Hayotingizdagi eng zoʻr sayohatni tasvirlang.', 'I went to… | It was… | We saw…'],
    ['How do you stay healthy?', 'Sogʻligʻingizni qanday saqlaysiz?', "I should… | I have to… | I don't…"],
    ['What interesting things have you done?', 'Qanday qiziqarli ishlar qilgansiz?', "I have… | I've never… | Once I…"]],
  B1: [
    ['Describe your job or your dream job.', 'Ishingiz yoki orzuyingizdagi ishni tasvirlang.', "I'm responsible for… | I've worked… | I'd like to…"],
    ['What would you do with a million dollars?', 'Million dollar bilan nima qilardingiz?', 'If I had… I would… | First of all…'],
    ['How has your life changed since childhood?', 'Bolalikdan beri hayotingiz qanday oʻzgardi?', "I used to… | I've got used to… | Nowadays…"],
    ['Describe a person who influenced you.', 'Sizga taʼsir qilgan odamni tasvirlang.', 'This is a person who… | He told me that…'],
    ['How is something made? Explain a process.', 'Biror narsa qanday yasalishini tushuntiring.', 'It is made from… | First… is… | After that…'],
    ['How do you learn new skills?', 'Yangi koʻnikmalarni qanday oʻrganasiz?', 'I enjoy… | I try to… | Instead of…']],
  B2: [
    ['Tell a story about a day when everything went wrong.', 'Hammasi chappasidan ketgan kun haqida hikoya qiling.', 'I had already… | By the time… | Eventually…'],
    ['Is working from home better than the office?', 'Uydan ishlash ofisdan yaxshiroqmi?', 'On the one hand… | However… | In conclusion…'],
    ['What do you regret and what did you learn?', 'Nimadan afsuslanasiz va nimani oʻrgandingiz?', 'I wish I had… | If I had known… | I should have…'],
    ['What will the world look like in 2050?', '2050-yilda dunyo qanday boʻladi?', 'By 2050 we will have… | People will be… | It seems to me…'],
    ['Does money make people happy?', 'Pul odamni baxtli qiladimi?', "To be honest… | It depends on… | That's a fair point, but…"],
    ['Should children have smartphones?', 'Bolalarda smartfon boʻlishi kerakmi?', 'In my opinion… | Although… | Therefore…']]
};
