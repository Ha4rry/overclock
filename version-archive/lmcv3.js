var outputDelay = 1/60;
timelapse = 0;
harrylf = document.querySelector("#logFile");
harrylf.click();
harrylf.disabled = true;
log = () => {return -1};

var ogInputArea = document.querySelector("#input");
var outputBox = document.querySelector("#output");

document.querySelector("#clock").disabled = true;
document.querySelector("#RAMWrapper").remove();
document.querySelector("#logWrapper").remove();

document.querySelector("#CPUWrapper").style.width = "1000px";
document.querySelector("#input").style="resize:both";
outputBox.style="resize:both";

document.querySelector("#input").style.height="450px";
outputBox.style.height="450px";

document.querySelector("#input").style.width="150px";
outputBox.style.width="243px";

document.querySelector("#CPU").innerHTML = `<button class="myButtonRed" style="float: right; padding:6px 8px; margin-right:4px; width:250px" onclick="pause();" id="pausebtn" title="Run/Pause"><i class="fa fa-play"></i></button>`;

document.querySelector("#CPU").style.height = "fit-content";
document.querySelector("#CPU").style.background = "rgba(0,0,0,0)";

document.body.querySelectorAll("h1")[0].outerHTML = `<h1 style="background-color:black;">
<font style="color:#F3801F">L</font><font style="color:#E99413">M</font><font style="color:#DCA90A">C</font><font style="color:#CCBC03"> </font><font style="color:#BACE01">O</font><font style="color:#A7DD01">V</font><font style="color:#92EA05">E</font><font style="color:#7DF40D">R</font><font style="color:#69FB17">C</font><font style="color:#54FE25">L</font><font style="color:#41FE35">O</font><font style="color:#30FB47">C</font><font style="color:#21F45A">K</font><font style="color:#14EA6F">E</font><font style="color:#0ADD84">D</font><font style="color:#04CE98"> </font><font style="color:#01BCAD">B</font><font style="color:#01A9BF">Y</font><font style="color:#0594D1"> </font><font style="color:#0C80E0">H</font><font style="color:#166BEC">A</font><font style="color:#2356F5">R</font><font style="color:#3343FC">R</font><font style="color:#4531FE">Y</font><font style="color:#5822FE"> </font><font style="color:#9604E8">:</font><font style="color:#AB01DA">&gt;</font><font style="color:#BE01CA"> </font><font style="color:#CF04B8"> </font><font style="color:#DE0BA5">[</font><font style="color:#EB1590">v</font><font style="color:#F5227B">3</font><font style="color:#FB3167">.</font><font style="color:#FE4352">0</font><font style="color:#FE5640">0</font><font style="color:#FA6B2E">]</font>
</h1>`;

document.querySelectorAll("center")[0].innerHTML = `<input type="text" id="inputfield" style="height: 55px; width: 500px; font-size:50px; font-family: courier new;" disabled=""><button onclick="submitInput()" id="submitbutton" style="font-size: 75px; margin-top: 10px; margin-bottom: 15px; font-family: &quot;Georgia&quot;;padding:10px; color: rgb(0, 0, 0); background: linear-gradient(90deg, rgb(26, 157, 184) 0%, rgb(38, 199, 38) 100%); border: 2px solid; cursor: default;" disabled="">Submit Input</button><button id="loadButton" onclick="initiateLoadFile()" style="font-size:35px;margin-top:10px; margin-bottom:20px;font-family:Tahoma;color:black;margin-right:5px;margin-left:30px;border: 2px solid black;cursor:pointer;background: linear-gradient(90deg,rgba(255, 0, 0, 1) 0%, rgba(0, 247, 255, 1) 100%);">Load from file</button><button onclick="saveFile()" id="saveButton" style="font-size:35px;margin-top:10px; margin-bottom:20px;margin-left:5px;margin-right:30px;font-family:Tahoma;color:black;border: 2px solid black;cursor:pointer;background: linear-gradient(90deg,rgba(0, 247, 255, 1) 0%, rgba(255, 0, 0, 1) 100%);">Save to file</button><button class="myButton" onclick="document.getElementById('linkPopup').style.display = 'block';" style="margin-top: 10px;">LMC Lookup Table</button><button class="myButton" onclick="document.getElementById('linkPopup2').style.display = 'block';" style="margin-top: 10px;">About this LMC Simulator</button>`;

document.body.style.background = `linear-gradient(161deg, rgba(117, 117, 117, 0.03) 0%, rgba(117, 117, 117, 0.03) 50%,rgba(8, 8, 8, 0.03) 50%, rgba(8, 8, 8, 0.03) 100%),linear-gradient(59deg, rgba(245, 245, 245, 0.05) 0%, rgba(245, 245, 245, 0.05) 50%,rgba(68, 68, 68, 0.05) 50%, rgba(68, 68, 68, 0.05) 100%),linear-gradient(286deg, rgba(107, 107, 107, 0.07) 0%, rgba(107, 107, 107, 0.07) 50%,rgba(7, 7, 7, 0.07) 50%, rgba(7, 7, 7, 0.07) 100%),linear-gradient(123deg, rgba(9, 9, 9, 0.09) 0%, rgba(9, 9, 9, 0.09) 50%,rgba(120, 120, 120, 0.09) 50%, rgba(120, 120, 120, 0.09) 100%),linear-gradient(170deg, rgba(202, 202, 202, 0.01) 0%, rgba(202, 202, 202, 0.01) 50%,rgba(19, 19, 19, 0.01) 50%, rgba(19, 19, 19, 0.01) 100%),linear-gradient(210deg, rgba(64, 64, 64, 0.04) 0%, rgba(64, 64, 64, 0.04) 50%,rgba(4, 4, 4, 0.04) 50%, rgba(4, 4, 4, 0.04) 100%),linear-gradient(90deg, rgb(36, 163, 152),rgb(36, 163, 66))`;

var submitButton = document.querySelector("#submitbutton");
var harryInputField = document.querySelector("#inputfield");
var harryLoadButton = document.querySelector("#loadButton");

harryInputField.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        submitButton.click();
    }
});
async function submitted() {
    return new Promise(resolve =>  submitButton.onclick = () => resolve());
};

async function ask(question) {
    harryInputField.disabled = false;
    submitButton.disabled = false;
    submitButton.style.cursor = "pointer";
    harryInputField.focus();
    await submitted();
    harryInputField.disabled = true;
    submitButton.disabled = true;
    submitButton.style.cursor = "default";
    givenInput = harryInputField.value;
    harryInputField.value = "";
    return givenInput;
};
var fastPC;
var fastMAR;
var fastMDR;
var fastCIR;
var fastACC;
var fastRAM = Array(100).fill(0);
var outputBuffer = [];

scanCode = () => {
    labels={};
    var counter = 0;
    var code = document.getElementById("codeListing").value.toUpperCase();
    var lines = code.split('\n');

    for(var i = 0;i < lines.length;i++){
        var line = lines[i].trim();
        if (line!="") {
            var instruction = line.split(/\s+/);
            if (instruction.length==2) {
                if (instruction[1]=="DAT") {
                    labels[instruction[0]]=counter;
                    fastRAM[counter] =0;
                } else if (!(instruction[0] in lookupTable)) {
                    labels[instruction[0]]=counter;
                }
            }
            if (instruction.length==3) {
                if (instruction[1]=="DAT") {
                    labels[instruction[0]]=counter;
                    fastRAM[counter] =instruction[2];
                } else if (!(instruction[0] in lookupTable)) {
                    labels[instruction[0]]=counter;
                }
            }
            counter++;
        }
    }
};

resetRAM = () => {fastRAM = Array(100).fill(0)};

async function load() {
    paused=true;
    document.getElementById("pausebtn").innerHTML='<i class="fa fa-play"></i>';
    cycles=0;

    fastPC = 0;
    fastMAR = 0;
    fastMDR = 0;
    fastCIR = 0;
    fastACC = 0;

    ogInputArea.value="";
    outputBox.value="";
    outputBuffer = [];

    resetRAM();

    scanCode();


    var counter = 0;
    var code = document.getElementById("codeListing").value.toUpperCase();
    var lines = code.split('\n');
    for(var i = 0;i < lines.length;i++){
        var line = lines[i].trim();
        if (line!="") {
            var instruction = line.split(/\s+/);
            if (instruction.length==3) {
                var label = instruction[0];
                var opcode = instruction[1];
                var operand = instruction[2];
                labels[label] = counter;
                if (operand in labels) operand = labels[operand];
                if (operand.length>1) {
                    if (operand.substring(0,1)=="@") {
                        operand=operand.substring(1);
                        if (isNaN(operand)) {
                            if (operand in labels) operand = "@" + labels[operand];
                        } else {
                            operand = "@" + operand;
                        }
                    } else if (operand.substring(0,1)=="#") {
                        operand=operand.substring(1);
                        if (isNaN(operand)) {
                            if (operand in labels) operand = "#" + labels[operand];
                        } else {
                            operand = "#" + operand;
                        }
                    }
                };

                if (opcode in lookupTable) {
                    var encode = lookupTable[opcode] + operand;
                    fastRAM[counter] = encode;
                    counter++;
                } else if (opcode=="DAT") {
                    counter++;
                }
            } else if (instruction.length==2) {
                if (instruction[0] in lookupTable) {
                    var opcode = instruction[0];
                    var operand = instruction[1];

                    if (operand in labels) operand = labels[operand];

                    if (operand.length>1) {
                        if (operand.substring(0,1)=="@") {
                            operand=operand.substring(1);
                            if (isNaN(operand)) {
                                if (operand in labels) operand = "@" + labels[operand];
                            } else {
                                operand = "@" + operand;
                            }
                        } else if (operand.substring(0,1)=="#") {
                            operand=operand.substring(1);
                            if (isNaN(operand)) {
                                if (operand in labels) operand = "#" + labels[operand];
                            } else {
                                operand = "#" + operand;
                            }
                        }
                    }


                    var encode = lookupTable[opcode] + operand;
                    fastRAM[counter] = encode;
                    counter++;
                } else {
                    labels[instruction[0]] = counter;
                    var opcode = instruction[1];
                    if (opcode in lookupTable) {
                        var encode = lookupTable[opcode];
                        fastRAM[counter]= encode;
                        counter++;
                    } else if (instruction[1]=="DAT") {
                        counter++;
                    }
                }

            } else {
                if (line in lookupTable) {
                    fastRAM[counter] = lookupTable[line];
                    counter++;
                }
            }
        }
    }
};

async function processInstruction(){
    pc=fastPC;

    var instruction = fastRAM[pc];
    fastMAR = pc;
    pc++;
    fastPC = pc;

    fastMDR = instruction;
    fastCIR = instruction;

    if (instruction=="000") {
        cycles++;
        cycles=0;
        paused=true;
        document.getElementById("pausebtn").innerHTML='<i class="fa fa-play"></i>';
        paused = true;
    } else if (instruction=="901") {
        cycles++;

        inp = await ask("User Input:");
        ogInputArea.value = ogInputArea.value + inp + "\n"; ogInputArea.scrollTop = ogInputArea.scrollHeight;
        fastACC = inp;

    } else if (instruction=="902") {
        cycles++;

        outputBuffer.push(fastACC);
    } else {
        var opcode = instruction.substr(0,1);
        var operandAddress = instruction.substr(1);
        var operand;
        var direct = false;
        if (operandAddress.substr(0,1)=="@") {
            operand = parseInt(fastRAM[operandAddress.substr(1)]);
        } else if (operandAddress.substr(0,1)=="#") {
            direct = true;
            operand = operandAddress.substr(1);
        } else {
            operand = operandAddress;
        };
        var accumulator = parseInt(fastACC);
        if (opcode=="1") {
            cycles++;
            var mdr;
            if (direct)	{
                mdr = parseInt(operand);
                fastMDR = mdr;
            } else {
                mdr = parseInt(fastRAM[operand]);
                fastMAR = operand;
                fastMDR = mdr;
            };
            accumulator += mdr;
            fastACC = accumulator;
        } else if (opcode=="2") {
            cycles++;
            var mdr;
            if (direct)	{
                mdr = parseInt(operand);
                fastMDR = mdr;
            } else {
                mdr = parseInt(fastRAM[operand]);
                fastMAR = operand;
                fastMDR = mdr;
            };
            accumulator -= mdr;
            fastACC = accumulator;
        } else if (opcode=="5") {
            cycles++;
            var mdr;
            if (direct)	{
                mdr = parseInt(operand);
                fastMDR = mdr;
            } else {
                mdr = parseInt(fastRAM[operand]);
                fastMAR = operand;
                fastMDR = mdr;
            };
            fastACC = mdr;
        } else if (opcode=="3") {
            cycles++;
            var mdr = parseInt(fastACC);
            fastMAR = operand;
            fastMDR = mdr;
            fastRAM[operand] = mdr;
        } else if (opcode=="6") {
            cycles++;
            fastPC = operand;
            pc=parseInt(operand);

        } else if (opcode=="7") {
            cycles++;
            if (accumulator==0) {
                fastPC = operand;
                pc=parseInt(operand);
            }
        } else if (opcode=="8") {
            cycles++;
            if (accumulator>=0) {
                fastPC = operand;
                pc=parseInt(operand);
            }
        }
    }
};

async function run() {
    paused = true;
    cycles=0;

    outputInterval = setInterval(dumpOutputBuffer, outputDelay);

    fastPC = 0;
    fastMAR = 0;
    fastMDR = 0;
    fastACC = 0;


    ogInputArea.value="";
    outputBox.value="";
    outputBuffer = [];

    scanCode();

    paused=false;
    document.getElementById("pausebtn").innerHTML='<i class="fa fa-pause"></i>';

    while (!paused){
        await processInstruction()
    };
    dumpOutputBuffer();
    harryInputField.value = "";
    harryInputField.disabled = true;
    submitButton.disabled = true;
    clearInterval(outputInterval);
    document.getElementById("pausebtn").innerHTML='<i class="fa fa-play"></i>';
};


pause = () => {
    if (!paused) {
        paused=true;
        submitButton.click();
    } else {
        run();
    }
};
dumpOutputBuffer = () => {
    if (outputBuffer.length != 0) {
        outputBox.value = outputBox.value + (outputBox.value == "" ? "" : "\n") + outputBuffer.join("\n");
        outputBuffer = [];
        outputBox.scrollTop = outputBox.scrollHeight;
    }
};

async function saveFile() {
    programText = document.querySelector("#codeListing").value;
    programBlob=new Blob([programText], {type: "text/plain"});
    programBlobURL=URL.createObjectURL(programBlob);
    invisLink=document.createElement('a');
    invisLink.href=programBlobURL;
    invisLink.download=`lmc_program.txt`;
    invisLink.style="display:none;";
    invisLink.click();
    window.setTimeout(function () {
        URL.revokeObjectURL(programBlobURL)
    }, 60*1000);
};

async function initiateLoadFile() {
    localLoadButton = document.createElement('input');
    localLoadButton.type = "file";
    localLoadButton.accept="text/plain";
    localLoadButton.id = "tempLoadButton";
    localLoadButton.name = "tempLoadButton";
    localLoadButton.style = "display:none;";
    localLoadButton.addEventListener("change", continueLoadFile);
    localLoadButton.click();
};

async function continueLoadFile(){
    programFile = localLoadButton.files[0];
    if (programFile){
        loadState = await programFile.text();
        document.querySelector("#codeListing").value = loadState;
        load();
    }
    else {
        alert("Error loading file, what the?! tell harry lol.");
    };
    localLoadButton.remove();
};
