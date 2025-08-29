const SUPABASE_URL = "https://kvvndawxujjztdzjiwku.supabase.co";
const SUPABASE_API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2dm5kYXd4dWpqenRkemppd2t1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwMzAwNDYsImV4cCI6MjA3MTYwNjA0Nn0.2rI4Zr_LfaNtiwIfntsmSQt3ZG0TxKC4OkAGQAPD9sc";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_API_KEY);

// ======
const addbtn = document.getElementById('addbtn');
const updbtn = document.getElementById('updbtn');
const getbtn = document.getElementById('getbtn');
const delbtn = document.getElementById('delbtn');
const inputTitle = document.getElementById('title');
const inputContact = document.getElementById('contact');
// ======

console.log(supabase);
addbtn.addEventListener('click', async () => {
    const data = await supabase.from('notes').insert
        (
            {
                title: inputTitle.value,
                contact: inputContact.value
            }
        );

    // if (error) {
    //     console.log(error.message);
    // }
    console.log(`data -> ${data}`);
})

getbtn.addEventListener('click', async () => {
    const data = await supabase.from('notes').select('*');

    console.log(data)
})

delbtn.addEventListener('click', async () => {
    const data = await supabase.from('notes').delete().eq("id", 3)

    console.log(data);

})
updbtn.addEventListener('click', async () => {

    const {error , data} = await supabase.from('notes').update({ title: "Week 5", contact: "Week 5 Summery" }).eq("id", 2);

    if(error){
        alert(error.message);
    }

    console.log(`Data --> ${data}`)
})
