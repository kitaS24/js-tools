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


setDarkMode(true);



app = new Card("",{border:2,bordercolor:"black",size:1});
let rows1 = new Row("");
let rows2 = new Row("");
let text = [new Text("",{background:"red"},"Hello"),new Text("",{background:"green"},","),new Text("",{background:"black"},"World")];
let buttonApply = new Button("a",{background:"green",size:5},"Apply");
let buttonDelete = new Button("b",{border:1,bordercolor:"red",size:5},"DELETE");
let checkboxToS = new Checkbox("ToS",{text:"red"},"I consent to ToS");
let toggleToS = new Toggle("ToS",{text:"red"},"I consent to ToS");
let i_text = new InputText("c",{},{prefix:"tel"});
let sampleimage = new Image("img",{},"https://picsum.photos/200");
let hr = new Hr("",{});
let testButton = new Button("a",{background:"blue",size:1},"Test Button");
let alert = new Alert("",{element:{dismiss:true},background:"red"});
let alertBody = new Text("alertBody",{},"<strong>This</strong> is an alert!");
let space = new YSpace("",{},"10em");
let btng = new ButtonGroup("",{});
let spinner = new Spinner("",{align:"right"});
let select = new Select("select1",{},{options:["option1","option2","test1","test2"]});
let list = new List("",{},{numbered:true,elements:["C++","JavaScript","Bash"]});
let table = new Table("table",{select:true},{elements:[[1,2,3],[4,5,6],[7,8,9],["#",0,"*"]]});

let span = new Span("",{background:"red"},"Hello");
let dropdown = new DropdownButton("",{},{title:"dropdown",elements:["C++","JavaScript","Bash"]});
let dropdown2 = new DropdownButton("",{},{title:"2nd dropdown",elements:["A","B","C"]});

let tabs = new Tabs("tabs1",{},{elements:["Tab 1","Tab 2","Tab 3"]});

let progress = new Progress("p1",{background:"red"},35);

let link = new Link("",{text:"red"},{html:"Hello, world!",href:"http://example.com"});
app.addElement(rows1);
app.addElement(rows2);
rows1.addElement(text[0],0);
rows1.addElement(text[1],1);
rows1.addElement(text[2],2);

rows2.addElement(buttonApply,0);
rows2.addElement(buttonDelete,2);
app.addElement(checkboxToS);
app.addElement(toggleToS);
app.addElement(i_text);
app.addElement(sampleimage);
app.addElement(hr);
app.addElement(sampleimage);
btng.addElement(testButton);
btng.addElement(testButton);
btng.addElement(testButton);
app.addElement(btng);
alert.addElement(alertBody);
app.addElement(alert);
app.addElement(spinner);
app.addElement(select);
app.addElement(space);
app.addElement(list);
app.addElement(table);
app.addElement(space);

app.addElement(span);
app.addElement(span);
app.addElement(dropdown);
app.addElement(dropdown2);
app.addElement(tabs);
app.addElement(progress);
app.addElement(link);



//draw
let index=layoutJson(app.append("body"));
app.append("body")
app.append("body")
console.log(index);

for (let i = 0; i < index.tabs1.elements.length; i++) {
    $(index.tabs1.elements[i]).html("this is tab #"+(i+1));
    
}



 });