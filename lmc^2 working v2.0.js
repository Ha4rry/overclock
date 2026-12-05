var outputDelay = 1/60;
timelapse = 0;
harrylf = document.querySelector("#logFile");
harrylf.click();
harrylf.disabled = true;
log = () => {return -1};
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

document.body.querySelectorAll("h1")[0].innerHTML = "Little Man Computer (LMC) CPU Simulator - HARRY'S OVERCLOCK v2.00";
document.querySelectorAll("center")[0].innerHTML = `<center><input type="text" id="inputfield" style="height: 55px; width: 500px; font-size:50px; font-family: courier new;" disabled=""><button onclick="submitInput()" id="submitbutton" disabled="" style="font-size:80px;margin-top:10px; margin-bottom:20px;">Submit input</button><button class="myButton" onclick="document.getElementById('linkPopup').style.display = 'block';" style="margin-top: 10px;">LMC Lookup Table</button>
<button class="myButton" onclick="document.getElementById('linkPopup2').style.display = 'block';" style="margin-top: 10px;">About this LMC Simulator</button></center>`;


var submitButton = document.querySelector("#submitbutton");
var inputField = document.querySelector("#inputfield");


inputField.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        submitButton.click();
    }
});
async function submitted() {
    return new Promise(resolve =>  submitButton.onclick = () => resolve());
};

async function ask(question) {
    inputField.disabled = false;
    submitButton.disabled = false;
    inputField.focus();
    await submitted();
    inputField.disabled = true;
    submitButton.disabled = true;
    givenInput = inputField.value;
    inputField.value = "";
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

    document.getElementById("input").value="";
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
        document.getElementById("input").value = document.getElementById("input").value + inp + "\n"; document.getElementById("input").scrollTop = document.getElementById("input").scrollHeight;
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


    document.getElementById("input").value="";
    outputBox.value="";
    outputBuffer = [];

    scanCode();

    paused=false;
    document.getElementById("pausebtn").innerHTML='<i class="fa fa-pause"></i>';

    while (!paused){
        await processInstruction()
    };
    dumpOutputBuffer();
    inputField.value = "";
    inputField.disabled = true;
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
