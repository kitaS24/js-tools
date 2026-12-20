function layoutJson(arr){
  let x={};
for (let i = 0; i < arr.length; i++) {
  if(arr[i][0]!="" && arr[i]!= undefined){
    x[arr[i][0]]=arr[i][1];
  }
  
}
return x;
}

function setDarkMode(b){
  if(b==true){
    $("html").attr("data-bs-theme","dark");
  }else{
    $("html").attr("data-bs-theme","white");
  }
}


function manageStyle(sel,style,type){
    let s = ["container-sm","container-md","container-lg","container-xl","container-xxl","w-100"];
    let col={
        "blue":"text-bg-primary",
        "green":"text-bg-success",
        "cyan":"text-bg-info",
        "yellow":"text-bg-warning",
        "red":"text-bg-danger",
        "gray":"text-bg-secondary",
        "black":"text-bg-dark",
        "white":"text-bg-light",

        "primary":"text-bg-primary",
        "success":"text-bg-success",
        "warning":"text-bg-warning",
        "danger":"text-bg-danger",
        "info":"text-bg-info"
    };
    let alert={
        "blue":"alert-primary",
        "green":"alert-success",
        "cyan":"alert-info",
        "yellow":"alert-warning",
        "red":"alert-danger",
        "gray":"alert-secondary",
        "black":"alert-dark",
        "white":"alert-light",

        "primary":"alert-primary",
        "success":"alert-success",
        "warning":"alert-warning",
        "danger":"alert-danger",
        "info":"alert-info"
    };
    let textcol={
        "blue":"text-primary",
        "green":"text-success",
        "cyan":"text-info",
        "yellow":"text-warning",
        "red":"text-danger",
        "gray":"text-secondary",
        "black":"text-dark",
        "white":"text-light",

        "primary":"text-primary",
        "success":"text-success",
        "warning":"text-warning",
        "danger":"text-danger",
        "info":"text-info"
    };
    let buttoncol={def:{
        "blue":"btn-primary",
        "green":"btn-success",
        "cyan":"btn-info",
        "yellow":"btn-warning",
        "red":"btn-danger",
        "gray":"btn-secondary",
        "black":"btn-dark",
        "white":"btn-light",
      
        "primary":"btn-primary",
        "success":"btn-success",
        "warning":"btn-warning",
        "danger":"btn-danger",
        "info":"btn-info"
      },
        outline:{
          "blue":"btn-outline-primary",
        "green":"btn-outline-success",
        "cyan":"btn-outline-info",
        "yellow":"btn-outline-warning",
        "red":"btn-outline-danger",
        "gray":"btn-outline-secondary",
        "black":"btn-outline-dark",
        "white":"btn-outline-light",

        "primary":"btn-outline-primary",
        "success":"btn-outline-success",
        "warning":"btn-outline-warning",
        "danger":"btn-outline-danger",
        "info":"btn-outline-info"
        }
    };
    
    
    let bordercol={
        "blue":"border-primary",
        "green":"border-success",
        "cyan":"border-info",
        "yellow":"border-warning",
        "red":"border-danger",
        "gray":"border-secondary",
        "black":"border-dark",
        "white":"border-light",

        "primary":"border-primary",
        "success":"border-success",
        "warning":"border-warning",
        "danger":"border-danger",
        "info":"border-info"
    };

    let linkStyle={
      "blue":"link-primary",
        "green":"link-success",
        "cyan":"link-info",
        "yellow":"link-warning",
        "red":"link-danger",
        "gray":"link-secondary",
        "black":"link-dark",
        "white":"link-light",

        "primary":"link-primary",
        "success":"link-success",
        "warning":"link-warning",
        "danger":"link-danger",
        "info":"link-info"
    };

    let align={/*"left":"position-absolute start-0",*/
      "center":"text-center"
      /*"right":"position-absolute end-0"*/
    }
    $(sel).addClass(s[style.size]);

    if(type!="-bg"){
      if(type=="button"){
        if(buttoncol.def[style.background]!=undefined){
            $(sel).addClass(buttoncol.def[style.background]);
            /*if(!(style.border >0)){
              $(sel).addClass(col[style.background]);
            }*/
          }else{
            $(sel).css({"background-color":style.background});
        }
      }else{
        if(type=="alert"){
          $(sel).addClass(alert[style.background]);
        }else{
          if(col[style.background]!=undefined){
              $(sel).addClass(col[style.background]);
          }else{
              $(sel).css({"background-color":style.background});
          }
        }
      }
    }
    //if(!(style.border >0 && type=="button")){
    if(type=="link"){
      if(linkStyle[style.text]!=undefined){
          $(sel).addClass(linkStyle[style.text]);
      }
    }else{
    if(textcol[style.text]!=undefined){
          $(sel).addClass(textcol[style.text]);
      }else{
          $(sel).css({"background-color":style.text});
      }
    }
    //}

    if(style.border >0){
      if(type=="button"){
        if(buttoncol.outline[style.bordercolor]!=undefined){
            $(sel).addClass(buttoncol.outline[style.bordercolor]);
          }
      }else{
      $(sel).addClass("border");
        $(sel).addClass("border-"+style.border);
        if(bordercol[style.bordercolor]!=undefined){
            $(sel).addClass(bordercol[style.bordercolor]);
        }
      }
    }
    if(style.rounded >0){
        $(sel).addClass("rounded-"+style.rounded);
    }else{
        if(style.rounded =="pill"){
            $(sel).addClass("rounded-pill");
        }
    }
    /*
    if(style.align !=undefined){
      if(align[style.align]!=undefined){
        $(sel).addClass(align[style.align]);
      }
    }*/

      if(style.textalign=="center"){
        $(sel).addClass("text-center");
      }

      if(type=="table"){
        if(style.striped==true){
          $(sel).addClass("table-striped");
        }
        if(style.border==true){
          $(sel).addClass("table-bordered");
        }
        if(style.hover==true){
          $(sel).addClass("table-hover");
        }
      }
      if(type=="table-head"){
        if(style.select==true){
          $(sel).addClass("table-success");
        }
      }
}


class Card {

  constructor(name,st) {
    this.inner=[];
    this.name = name;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  addElement(el){
    this.inner.push(el);
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<div id='"+u1+"'></div>");
    manageStyle("#"+u1,this.style);
    let ra=[];
    for (let i = 0; i < this.inner.length; i++) {
        ra=ra.concat(this.inner[i].append("#"+u1));
    }
    ra=ra.concat([[this.name,{main:"#"+u1}]]);
    return ra;
  }
}

class Row {

  constructor(name,st) {
    this.inner=[];
    this.name = name;
    this.style={};
    this.style.element={};
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  addElement(el,num){
    if(this.inner[num]==undefined){
      this.inner[num] = []; 
    }
    this.inner[num].push(el);
  }

  append(selector){
    if(this.style.element==undefined){this.style.element={};}
    let u1=createUnique();
    $(selector).append("<div id='"+u1+"'></div>");
    $("#"+u1).addClass("row");
    if(this.style.element.padding!=true){$("#"+u1).css({"margin-left":"0px","margin-right":"0px"});}
    manageStyle("#"+u1,this.style);
    let ra=[];
    for (let i = 0; i < this.inner.length; i++) {
      let u2=createUnique();
      $("#"+u1).append("<div id='"+u2+"'></div>");
      $("#"+u2).addClass("col");
      if(this.style.element.padding!=true){$("#"+u2).css({"padding-left":"0px","padding-right":"0px"});}
      if(this.inner[i]){
        for(let j = 0; j < this.inner[i].length; j++) {
          ra=ra.concat(this.inner[i][j].append("#"+u2));
        }
      }
    }
    ra=ra.concat([[this.name,{main:"#"+u1}]]);
    return ra;
  }
}

class Text {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<p id='"+u1+"'></p>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}

class Button {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<button id='"+u1+"'></button><br>");
    manageStyle("#"+u1,this.style,"button");
    $("#"+u1).addClass("btn");
    $("#"+u1).attr("type","button");
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}

class Checkbox {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    
    if(st!=undefined){
      this.style=st;
    }else{
      this.style={};
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    if(this.style.element==undefined){this.style.element={};}
    let u0=createUnique();
    let u1=createUnique();
    let u2=createUnique();
    $(selector).append("<div id='"+u0+"'></div>");
    if(this.style.element.disabled==true){
      $("#"+u0).append("<input type='checkbox' class='form-check-input' id='"+u1+"' name='"+u1+"' disabled>");
    }else{
      $("#"+u0).append("<input type='checkbox' class='form-check-input' id='"+u1+"' name='"+u1+"'>");
    }
    $("#"+u0).append("<label id='"+u2+"' for='"+u1+"' class='form-check-label'></label>");
    $("#"+u0).addClass("form-check");
    manageStyle("#"+u1,this.style);
    manageStyle("#"+u2,this.style,"-bg");
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u2).html(this.contence);
      return [[this.name,{main:"#"+u1,label:"#"+u2}]];
    }
  }
}

class Toggle {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    
    if(st!=undefined){
      this.style=st;
    }else{
      this.style={};
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    if(this.style.element==undefined){this.style.element={};}
    let u0=createUnique();
    let u1=createUnique();
    let u2=createUnique();
    $(selector).append("<div id='"+u0+"'></div>");
    if(this.style.element.disabled==true){
      $("#"+u0).append("<input type='checkbox' class='form-check-input' id='"+u1+"' name='"+u1+"' disabled>");
    }else{
      $("#"+u0).append("<input type='checkbox' class='form-check-input' id='"+u1+"' name='"+u1+"'>");
    }
    $("#"+u0).append("<label id='"+u2+"' for='"+u1+"' class='form-check-label'></label>");
    $("#"+u0).addClass("form-check form-switch");
    manageStyle("#"+u1,this.style);
    manageStyle("#"+u2,this.style,"-bg");
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u2).html(this.contence);
      return [[this.name,{main:"#"+u1,label:"#"+u2}]];
    }
  }
}


class InputText {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    
    if(st!=undefined){
      this.style=st;
    }else{
      this.style={};
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    if(this.style.element==undefined){this.style.element={};}
    let u0=createUnique();
    let u1=createUnique();
    let u2=createUnique();
    let u3=createUnique();
    $(selector).append("<div id='"+u0+"'></div>");
    $("#"+u0).append("<span id='"+u1+"'></span>");
    $("#"+u0).append("<input id='"+u2+"'>");
    $("#"+u0).append("<span id='"+u3+"'></span>");

    $("#"+u0).addClass("input-group");
    $("#"+u1).addClass("input-group-text");
    $("#"+u2).addClass("form-control");
    $("#"+u3).addClass("input-group-text");

    if(this.contence.type !=undefined){
      $("#"+u2).attr("type",this.contence.type);
    }

    manageStyle("#"+u1,this.style);
    manageStyle("#"+u2,this.style);
    manageStyle("#"+u3,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      if(this.contence.prefix ==undefined){
        $("#"+u1).css({"display":"none"});
      }else{
        $("#"+u1).html(this.contence.prefix);
      }
      if(this.contence.postfix ==undefined){
        $("#"+u3).css({"display":"none"});
      }else{
        $("#"+u3).html(this.contence.postfix);
      }
      return [[this.name,{prefix:"#"+u1,main:"#"+u2,postfix:"#"+u3}]];
    }
  }
}

class Image {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<image id='"+u1+"'></image><br>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).attr("src",this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}

class Br {

  constructor(name) {
    //this.inner=[];
    this.name = name;
  }

  append(selector){
    $(selector).append("<br>");
    return [["",{}]];
  }
}

class Hr {

  constructor(name,st) {
    //this.inner=[];
    this.name = name;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    $(selector).append("<hr>");
    return [["",{}]];
  }
}


class Alert {

  constructor(name,st,contence) {
    this.inner=[];
    this.name = name;
    this.contence = contence;
    //if(st!=undefined){
      this.style=st;
    //}
  }

  setStyle(json){
    this.style=json;
  }

  addElement(el){
    this.inner.push(el);
  }

  append(selector){
    if(this.style.element==undefined){this.style.element={};}

    let u1=createUnique();
    $(selector).append("<div id='"+u1+"'></div>");
    $("#"+u1).addClass("alert");
    if(this.style.element.dismiss==true){
      $("#"+u1).addClass("alert-dismissible fade show");

      $("#"+u1).append("<button type='button' class='btn-close' data-bs-dismiss='alert'></button>");
    }
    manageStyle("#"+u1,this.style,"alert");
    

    //this is a node
    let ra=[];
    for (let i = 0; i < this.inner.length; i++) {
        ra=ra.concat(this.inner[i].append("#"+u1));
    }
    return ra;
  }
}

class YSpace {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<div id='"+u1+"'></div>");
    $("#"+u1).css({"height":this.contence});
    return [[this.name,{main:"#"+u1}]];
  }
}

class ButtonGroup {

  constructor(name,st,contence) {
    this.inner=[];
    this.name = name;
    this.contence = contence;
    //if(st!=undefined){
      this.style=st;
    //}
  }

  setStyle(json){
    this.style=json;
  }

  addElement(el){
    this.inner.push(el);
  }

  append(selector){
    if(this.style.element==undefined){this.style.element={};}

    let u1=createUnique();
    $(selector).append("<div id='"+u1+"'></div>");
    $("#"+u1).addClass("btn-group");
    manageStyle("#"+u1,this.style,"alert");
    

    //this is a node
    let ra=[];
    for (let i = 0; i < this.inner.length; i++) {
        ra=ra.concat(this.inner[i].append("#"+u1));
    }
    return ra;
  }
}

class Spinner {

  constructor(name,st) {
    //this.inner=[];
    this.name = name;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<div id='"+u1+"'></div>");
    manageStyle("#"+u1,this.style);
    $("#"+u1).addClass("spinner-border");
    return [[this.name,{main:"#"+u1}]];
  }
}

class Header {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<h1 id='"+u1+"'></h1>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}

class Header2 {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<h2 id='"+u1+"'></h2>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}
class Header3 {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<h3 id='"+u1+"'></h3>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}
class Header4 {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<h4 id='"+u1+"'></h4>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}
class Header5 {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<h5 id='"+u1+"'></h5>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}
class Header6 {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<h6 id='"+u1+"'></h6>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}
class Select {

  constructor(name,st,contence/*JSON!*/) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<select id='"+u1+"'></select>");
    manageStyle("#"+u1,this.style);

    $("#"+u1).addClass("form-select");
    
    //this is a leaf node
    if(this.contence !=undefined){

      let ids=[];

      for (let i = 0; i < this.contence.options.length; i++) {
        let t=createUnique();
        $("#"+u1).append("<option id='"+t+"'>"+this.contence.options[i]+"</option>");
        
        ids.push("#"+t);
      }
      return [[this.name,{main:"#"+u1,elements:ids}]];
    }
  }
}

class List  {

  constructor(name,st,contence/*JSON!*/) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    if(this.contence.numbered==true){
      $(selector).append("<ol id='"+u1+"'></ol>");
      $("#"+u1).addClass("list-group list-group-numbered");
    }else{
      $(selector).append("<ul id='"+u1+"'></ul>");
      $("#"+u1).addClass("list-group");
    }
    if(this.contence.horizontal==true){
      $("#"+u1).addClass("list-group-horizontal");
    }
    if(this.contence.flush==true){
      $("#"+u1).addClass("list-group-flush");
    }
    manageStyle("#"+u1,this.style);

    
    
    //this is a leaf node
    if(this.contence !=undefined){

      let ids=[];

      for (let i = 0; i < this.contence.elements.length; i++) {
        let t=createUnique();
        $("#"+u1).append("<li id='"+t+"'>"+this.contence.elements[i]+"</li>");
        $("#"+t).addClass("list-group-item");

        ids.push("#"+t);
      }
      return [[this.name,{main:"#"+u1,elements:ids}]];
    }
  }
}

class Table  {

  constructor(name,st,contence/*JSON!*/) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<table id='"+u1+"'></table>");
    $("#"+u1).addClass("table");
    
    if(this.contence.horizontal==true){
      $("#"+u1).addClass("list-group-horizontal");
    }
    if(this.contence.flush==true){
      $("#"+u1).addClass("list-group-flush");
    }
    manageStyle("#"+u1,this.style,"table");

    
    
    //this is a leaf node
    if(this.contence !=undefined){

      let ids=[];

      for (let i = 0; i < this.contence.elements.length; i++) {
        let t0=createUnique();
        if(i==0){
          $("#"+u1).append("<thead><tr id='"+t0+"'></tr></thead><tbody>");
          manageStyle("#"+t0,this.style,"table-head");
        }else{
          $("#"+u1).append("<tr id='"+t0+"'></tr>");
        }
        for (let j = 0; j < this.contence.elements[i].length; j++) {
          let t=createUnique();
          $("#"+t0).append("<th id='"+t+"'>"+this.contence.elements[i][j]+"</th>");
          ids.push("#"+t);
        }

        
      }
      $("#"+u1).append("</tbody>");
      return [[this.name,{main:"#"+u1,elements:ids}]];
    }
  }
}

class Span {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<span id='"+u1+"'></span>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}


class DropdownButton  {

  constructor(name,st,contence/*JSON!*/) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    let b1=createUnique();
    $(selector).append("<button type='button' id='"+b1+"' data-bs-toggle='dropdown'>"+this.contence.title+"</button>");
    $(selector).append("<ul id='"+u1+"'></ul>");
    $("#"+u1).addClass("dropdown-menu");
    $("#"+b1).addClass("btn dropdown-toggle");

    manageStyle("#"+u1,this.style);

    
    //this is a leaf node
    if(this.contence !=undefined){

      let ids=["#"+b1];

      for (let i = 0; i < this.contence.elements.length; i++) {
        let t=createUnique();
        $("#"+u1).append("<li id='"+t+"'>"+this.contence.elements[i]+"</li>");
        $("#"+t).addClass("dropdown-item");

        ids.push("#"+t);
      }
      return [[this.name,{main:"#"+b1,elements:ids}]];
    }
  }
}

class Tabs  {

  constructor(name,st,contence/*JSON!*/) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<ul id='"+u1+"'></ul>");
    $("#"+u1).addClass("nav nav-tabs");

    manageStyle("#"+u1,this.style);

    
    //this is a leaf node
    if(this.contence !=undefined){

      let ids=[];


      for (let i = 0; i < this.contence.elements.length; i++) {
        let t=createUnique();
        $(selector).append("<div id='"+t+"'></div>");
        if(i!=0){$("#"+t).hide();}
        ids.push("#"+t);
      }

      for (let i = 0; i < this.contence.elements.length; i++) {
        let t=createUnique();
        let t1=createUnique();
        $("#"+u1).append("<li id='"+t+"'></li>");
        $("#"+t).addClass("nav-item");

        $("#"+t).append("<button id='"+t1+"'>"+this.contence.elements[i]+"</button>");
        $("#"+t1).addClass("nav-link");


        $(selector).append("<ul id='"+u1+"'></ul>");
        $("#"+t1).click(()=>{
          for (let j = 0; j < ids.length; j++) {
            if(i==j){
              $(ids[i]).show();
            }else{
              $(ids[j]).hide();
            }
          }
          
        });

        
      }
      return [[this.name,{main:"#"+u1,elements:ids}]];
    }
  }
}

class Progress {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    if(this.style.element==undefined){this.style.element={};}
    let u1=createUnique();
    let u2=createUnique();
    $(selector).append("<div id='"+u1+"'></div>");
    $("#"+u1).addClass("progress");

    $("#"+u1).append("<div id='"+u2+"'></div>");
    if(this.style.element.striped==true){
      $("#"+u2).addClass("progress-bar progress-bar-striped progress-bar-animated");
    }else{
      $("#"+u2).addClass("progress-bar");
    }

    manageStyle("#"+u2,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u2).css({width:this.contence+"%"});
      return [[this.name,{main:"#"+u2,outer:"#"+u1}]];
    }
  }
}

class Link {

  constructor(name,st,contence) {
    //this.inner=[];
    this.name = name;
    this.contence = contence;
    if(st!=undefined){
      this.style=st;
    }
  }

  setStyle(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<a id='"+u1+"'></a>");
    manageStyle("#"+u1,this.style,"link");
    $("#"+u1).addClass("link");
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence.html);
      $("#"+u1).attr("href",this.contence.href);
      return [[this.name,{main:"#"+u1}]];
    }
  }
}