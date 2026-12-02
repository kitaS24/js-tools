function layoutJson(arr){
  let x={};
for (let i = 0; i < arr.length; i++) {
  if(arr[i][0]!=""){
    if(arr[i].length>=3){
      x[arr[i][0]]=[arr[i][1],arr[i][2]];
    }else{
      x[arr[i][0]]=[arr[i][1]];
    }
  }
  
}
return x;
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
        "white":"text-bg-light"
    };
    let textcol={
        "blue":"text-primary",
        "green":"text-success",
        "cyan":"text-info",
        "yellow":"text-warning",
        "red":"text-danger",
        "gray":"text-secondary",
        "black":"text-dark",
        "white":"text-light"
    };
    let buttoncol={def:{
        "blue":"btn-primary",
        "green":"btn-success",
        "cyan":"btn-info",
        "yellow":"btn-warning",
        "red":"btn-danger",
        "gray":"btn-secondary",
        "black":"btn-dark",
        "white":"btn-light"},
        outline:{
          "blue":"btn-outline-primary",
        "green":"btn-outline-success",
        "cyan":"btn-outline-info",
        "yellow":"btn-outline-warning",
        "red":"btn-outline-danger",
        "gray":"btn-outline-secondary",
        "black":"btn-outline-dark",
        "white":"btn-outline-light"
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
        "white":"border-light"
    };
    $(sel).addClass(s[style.size]);

    if(type=="button"){
      if(buttoncol[style.background]!=undefined){
          $(sel).addClass(buttoncol[style.background]);
      }else{
          $(sel).css({"background-color":style.background});
      }
    }else{
      if(col[style.background]!=undefined){
          $(sel).addClass(col[style.background]);
      }else{
          $(sel).css({"background-color":style.background});
      }
    }

    if(textcol[style.text]!=undefined){
          $(sel).addClass(textcol[style.text]);
      }else{
          $(sel).css({"background-color":style.text});
      }

    if(style.border >0){
      $(sel).addClass("border");
        $(sel).addClass("border-"+style.border);
        if(bordercol[style.bordercolor]!=undefined){
            $(sel).addClass(bordercol[style.bordercolor]);
        }
    }
    if(style.rounded >0){
        $(sel).addClass("rounded-"+style.rounded);
    }else{
        if(style.rounded =="pill"){
            $(sel).addClass("rounded-pill");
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

  style(json){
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

  style(json){
    this.style=json;
  }

  addElement(el,num){
    if(this.inner[num]==undefined){
      this.inner[num] = []; 
    }
    this.inner[num].push(el);
  }

  append(selector){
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

  style(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<p id='"+u1+"'></p>");
    manageStyle("#"+u1,this.style);
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,["#"+u1]]];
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

  style(json){
    this.style=json;
  }

  append(selector){
    let u1=createUnique();
    $(selector).append("<button id='"+u1+"'></button>");
    manageStyle("#"+u1,this.style,"button");
    $("#"+u1).addClass("btn");
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u1).html(this.contence);
      return [[this.name,["#"+u1]]];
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
    if(this.style.element==undefined){this.style.element={};}
  }

  style(json){
    this.style=json;
  }

  append(selector){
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
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u2).html(this.contence);
      return [[this.name,["#"+u1,"#"+u2]]];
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
    if(this.style.element==undefined){this.style.element={};}
  }

  style(json){
    this.style=json;
  }

  append(selector){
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
    
    //this is a leaf node
    if(this.contence !=undefined){
      $("#"+u2).html(this.contence);
      return [[this.name,["#"+u1,"#"+u2]]];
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
    if(this.style.element==undefined){this.style.element={};}
  }

  style(json){
    this.style=json;
  }

  append(selector){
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

    manageStyle("#"+u1,this.style);
    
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
      return [[this.name,["#"+u1,"#"+u2,"#"+u3]]];
    }
  }
}