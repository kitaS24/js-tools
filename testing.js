function cssTester(a){
    let colors = ["blue","green","cyan","yellow","red","gray","black","white"];
    let round = [1,2,3,4,5,"pill"];

    let b=a.size?6:1;
    let c=a.bg?colors.length:1;
    let d=a.text?colors.length:1;
    let e=a.border?6:1;
    let f=a.bc?colors.length:1;
    let g=a.round?6:1;
    for (let v_size = 0; v_size < b; v_size++) {
        for (let v_bg = 0; v_bg < c; v_bg++) {
            for (let v_text = 0; v_text < d; v_text++) {
                for (let v_border = 0; v_border < e; v_border++) {
                    for (let v_bc = 0; v_bc < f; v_bc++) {
                        for (let v_r = 0; v_r < g; v_r++) {
                            let style = {
                                size:a.size?v_size:undefined,
                                background:a.bg?colors[v_bg]:undefined,
                                text:a.text?colors[v_text]:undefined,
                                border:a.border?v_border:undefined,
                                bordercolor:a.bc?colors[v_bc]:undefined,
                                rounded:a.round?round[v_r]:undefined
                            };
                            let el=[];

                            el.push(new Card("",style));
                            //el.push(new Row("",style));
                            el.push(new Alert("",style,""));
                            el.push(new Text("",style,"sample string..."));
                            el.push(new Button("",style,"sample string..."));
                            el.push(new Checkbox("",style,"sample string..."));
                            el.push(new Toggle("",style,"sample string..."));
                            el.push(new InputText("",style,{prefix:"sample",postfix:"text..."}));
                            el.push(new Image("",style,"https://picsum.photos/200"));
                            el.push(new Spinner("",style,"https://picsum.photos/200"));
                        
                        
                            for (let i = 0; i < el.length; i++) {
                                el[i].append("#b");
                                
                            }
                        }
                    }
                }
            }
        }
    }
}
let index;
$(document).ready(function(){

    let menu= new Card("",{size:5,background:"gray"});
    let checkbox_size =new Toggle("ch_size",{},"size");
    let checkbox_background =new Toggle("ch_background",{},"background");
    let checkbox_text =new Toggle("ch_text",{},"text");
    let checkbox_border =new Toggle("ch_border",{},"border");
    let checkbox_bordercolor =new Toggle("ch_bordercolor",{},"bordercolor");
    let checkbox_rounded =new Toggle("ch_rounded",{},"rounded");

    let start =new Button("start",{background:"green",border:2,bordercolor:"blue"},"START!");

    menu.addElement(new Header("",{textalign:"center"},"Options"))
    menu.addElement(checkbox_size);
    menu.addElement(checkbox_background);
    menu.addElement(checkbox_text);
    menu.addElement(checkbox_border);
    menu.addElement(checkbox_bordercolor);
    menu.addElement(checkbox_rounded);
    menu.addElement(new Hr("",{}));
    menu.addElement(start);

    index=layoutJson(menu.append("#a"));

    //setTimeout(function x(){
    $(index.start.main).click(function a(){
        let j={};
        if($(index.ch_size.main).is(":checked")){j.size=true;}
        if($(index.ch_background.main).is(":checked")){j.bg=true;}
        if($(index.ch_text.main).is(":checked")){j.text=true;}
        if($(index.ch_border.main).is(":checked")){j.border=true;}
        if($(index.ch_bordercolor.main).is(":checked")){j.bc=true;}
        if($(index.ch_rounded.main).is(":checked")){j.round=true;}
    
        $("#b").html("");
        cssTester(j);
    });
    //},100);

    console.log(index);


})