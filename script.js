let app;//for testing purposes

$(document).ready(function(){
    
/*let*/ /*app= new Bspl("body");
app.createLayout({split:"h",ratio:32,usePx:true,defClass:["text-bg-primary","text-bg-dark"]});
app.inner[1].createLayout({split:"v",ratio:.05,usePx:true,defClass:["text-bg-success","text-bg-dark"]});
app.inner[1].inner[1].createLayout({split:"v",ratio:.15,usePx:false,defClass:["text-bg-warning","text-bg-dark"]});
app.inner[1].inner[1].inner[1].createLayout({split:"h",ratio:60,usePx:true,defClass:["text-bg-secondary","text-bg-dark"]});

app.inner[1].inner[1].inner[0].createLayout({split:"h",ratio:60,usePx:true,defClass:["text-bg-dark"]});
app.inner[1].inner[1].inner[0].inner[1].createLayout({name:["fav","recent"],split:"h",ratio:240,usePx:true,defClass:["text-bg-danger","text-bg-secondary"]});


let topBar = app.inner[0].selector;
let viewBar = app.inner[1].inner[0].selector;
let chatTopBar = app.inner[1].inner[1].inner[1].inner[0].selector;
let chat = app.inner[1].inner[1].inner[1].inner[1].selector;

app.inner[1].inner[1].inner[1].inner[1].setName("chatwindow");

let chatSideBarTop = app.inner[1].inner[1].inner[0].inner[0].selector;
let chatSideBarFav = (app.searchTreeByName("fav")).obj.selector;// old way:app.inner[1].inner[1].inner[0].inner[1].inner[0].selector;
let chatSideBarRecent = (app.searchTreeByName("recent")).obj.selector;// old way:app.inner[1].inner[1].inner[0].inner[1].inner[1].selector;


$(topBar).html("this is top bar");
$(viewBar).html("this is view bar");
$(chatTopBar).html("this is chat top bar");
//$(chat).html("this is chat");

$(chatSideBarTop).html("this is chatSideBarTop");
$(chatSideBarFav).html("this is Favourites");
$(chatSideBarRecent).html("this is Recent");

*/






app = new Card("",{border:2,bordercolor:"black",size:0});
let rows1 = new Row("");
let rows2 = new Row("");
let text = [new Text("",{background:"red"},"Hello"),new Text("",{background:"green"},","),new Text("",{background:"black"},"World")];
let buttonApply = new Button("",{background:"green",size:5},"Apply");
let buttonDelete = new Button("",{border:1,bordercolor:"red",size:5,text:"red"},"DELETE");
app.addElement(rows1);
app.addElement(rows2);
rows1.addElement(text[0],0);
rows1.addElement(text[1],1);
rows1.addElement(text[2],2);

rows2.addElement(buttonApply,0);

rows2.addElement(buttonDelete,2);

//draw
app.append("body");

 });