  class Bspl {

  constructor(selector,name) {
    this.selector = selector;
    this.name = name;
    
    if(selector=="body"){
        $("body").css({"width":"100vw","height":"100vh"});
    }
  }
  
  createLayout(json){

    $(this.selector).css({"padding-left":"0px","padding-right":"0px","margin-right":"0px","margin-left":"0px"});
    if(json.name ==undefined){json.name=[];}

    if(json.split=="v"){
        json.usePx=false;//broken, do not use
        let best=json.usePx==true?json.ratio:Math.round(json.ratio*12);
        let b2;
        if(json.usePx!=true){
            best = clamp(best,1,11);
            b2=12-best;
        }
        let u1=createUnique();
        let u2=createUnique();
        let x = createUnique();
        $(this.selector).append("<div id='"+x+"' class='row'></div>");
        
        if(json.usePx==true){
            $("#"+x).append("<div id='"+u1+"'></div>");
            $("#"+x).append("<div id='"+u2+"'></div>");
            $("#"+u1).css({"width":(best+"px")});
            $("#"+u2).css({"width":("calc(100% - "+(best+"px"))});
        }else{
            $("#"+x).append("<div id='"+u1+"' class='col-"+best+"'></div>");
            $("#"+x).append("<div id='"+u2+"' class='col-"+b2+"'></div>");
        }
        $("#"+x).addClass("h-100");
        $("#"+x).css({"padding-left":"0px","padding-right":"0px","margin-right":"0px","margin-left":"0px"});
        $("#"+u1).addClass("h-100");
        $("#"+u2).addClass("h-100");

        if(json.defClass != undefined){
            if(json.defClass.length ==1){
                $("#"+u1).addClass(json.defClass[0]);
                $("#"+u2).addClass(json.defClass[0]);
            }else{
                $("#"+u1).addClass(json.defClass[0]);
                $("#"+u2).addClass(json.defClass[1]);
            }
        }
        
        this.inner=[new Bspl("#"+u1,json.name.length>=1?json.name[0]:""),new Bspl("#"+u2,json.name.length>=2?json.name[1]:"")];
    
    }
    if(json.split=="h"){
        let sp=json.usePx==true?json.ratio:json.ratio*100;
        let u1=createUnique();
        let u2=createUnique();
        let x = createUnique();
        $(this.selector).append("<div id='"+x+"'></div>");
        $("#"+x).append("<div id='"+u1+"'></div>");
        $("#"+x).append("<div id='"+u2+"'></div>");
        
        $("#"+x).addClass("h-100");
        $("#"+x).addClass("w-100");
        $("#"+x).css({"padding-left":"0px","padding-right":"0px","margin-right":"0px","margin-left":"0px"});
        if(json.usePx==true){
            $("#"+u1).css({"height":(sp+"px")});
            $("#"+u2).css({"height":("calc(100% - "+(sp+"px"))});
        }else{
            $("#"+u1).css({"height":(sp+"%")});
            $("#"+u2).css({"height":((100-sp)+"%")});
        }

        if(json.defClass != undefined){
            if(json.defClass.length ==1){
                $("#"+u1).addClass(json.defClass[0]);
                $("#"+u2).addClass(json.defClass[0]);
            }else{
                $("#"+u1).addClass(json.defClass[0]);
                $("#"+u2).addClass(json.defClass[1]);
            }
        }
        
        this.inner=[new Bspl("#"+u1,json.name.length>=1?json.name[0]:""),new Bspl("#"+u2,json.name.length>=2?json.name[1]:"")];
    
    }
  }

  setName(name){
    this.name=name;
  }
  searchTreeByName(name){
    //binary tree

    if(name == this.name){
        return {res:true,path:""};
    }

    if(this.inner !=undefined){
    if(this.inner[0]){
        let t = this.inner[0].searchTreeByName(name);
        if(t.res){
            if(t.path.length ==0){return {res:true,path:("0"+t.path),obj:this.inner[0]};}else
                {return {res:true,path:("0"+t.path),obj:t.obj};}
        }
    }
    if(this.inner[1]){
        let t = this.inner[1].searchTreeByName(name);
        if(t.res){
            if(t.path.length ==0){return {res:true,path:("1"+t.path),obj:this.inner[1]};}else
                {return {res:true,path:("1"+t.path),obj:t.obj};}
        }
    }
}
    return {res:false,obj:undefined};
  }


  toggleDebug(str){
    if(str==undefined){str="";}
    if(this.inner !=undefined){
        if(this.inner[0]){
            this.inner[0].toggleDebug(str+"0");
        }  
        if(this.inner[1]){
            this.inner[1].toggleDebug(str+"1");
        }  
    }else{
        $(this.selector).html("<h5>DEBUG:</h5><p>name:"+this.name+"<br>selector:"+this.selector+"<br>path:"+str+"</p>");
        $(this.selector).css({"line-break":"anywhere","overflow":"scroll","scrollbar-width":"thin"});
    }
  }
}
/*
class Message{
    constructor(container,html,uname,uicon) {
        this.container = container;
        this.msg = html;
        this.user = {};
        this.user.name = uname;
        this.user.icon = uicon;

        let u1 = createUnique();
        let u2 = createUnique();
        let u3 = createUnique();
        this.selector="#"+u1;
        this.profile="#"+u2;
        this.msgSelector="#"+u3;
        $(this.container).append("<div id='"+u1+"'><div id='"+u2+"'></div><div id='"+u3+"'></div></div>");
        $(this.selector).addClass("container-md");
        $(this.msgSelector).html(this.msg);
        $(this.profile).addClass("row");
        $(this.profile).append("<img><span></span>");
        $(this.profile+" img").addClass("col-1 rounded-circle w-auto");
        $(this.profile+" span").addClass("col-4");

        $(this.profile+" img").css({"width":"32px","height":"32px"});
        $(this.msgSelector).css({"margin-left":"32px"});


        $(this.profile+" img").attr("src",this.user.icon);
        $(this.profile+" span").html(this.user.name);

    }

    updateMsg(html){
        this.msg = html;
        $(this.selector).html(this.msg);
    }
    updateUName(uname){
        this.user.name = uname;
        $(this.profile+" span").html(this.user.name);
    }
    updateUIcon(uicon){
        this.user.icon = uicon;
        $(this.profile+" img").attr("src",this.user.icon);
    }
}
*/


window.parse = Bspl;