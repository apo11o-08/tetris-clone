let board = {
'a0': '', 'a1': '', 'a2': '', 'a3': '', 'a4': '', 'a5': '', 'a6': '', 'a7': '', 'a8': '', 'a9': '', 
'b0': '', 'b1': '', 'b2': '', 'b3': '', 'b4': '', 'b5': '', 'b6': '', 'b7': '', 'b8': '', 'b9': '', 
'c0': '', 'c1': '', 'c2': '', 'c3': '', 'c4': '', 'c5': '', 'c6': '', 'c7': '', 'c8': '', 'c9': '', 
'd0': '', 'd1': '', 'd2': '', 'd3': '', 'd4': '', 'd5': '', 'd6': '', 'd7': '', 'd8': '', 'd9': '', 
'e0': '', 'e1': '', 'e2': '', 'e3': '', 'e4': '', 'e5': '', 'e6': '', 'e7': '', 'e8': '', 'e9': '', 
'f0': '', 'f1': '', 'f2': '', 'f3': '', 'f4': '', 'f5': '', 'f6': '', 'f7': '', 'f8': '', 'f9': '', 
'g0': '', 'g1': '', 'g2': '', 'g3': '', 'g4': '', 'g5': '', 'g6': '', 'g7': '', 'g8': '', 'g9': '', 
'h0': '', 'h1': '', 'h2': '', 'h3': '', 'h4': '', 'h5': '', 'h6': '', 'h7': '', 'h8': '', 'h9': '', 
'i0': '', 'i1': '', 'i2': '', 'i3': '', 'i4': '', 'i5': '', 'i6': '', 'i7': '', 'i8': '', 'i9': '', 
'j0': '', 'j1': '', 'j2': '', 'j3': '', 'j4': '', 'j5': '', 'j6': '', 'j7': '', 'j8': '', 'j9': '', 
'k0': '', 'k1': '', 'k2': '', 'k3': '', 'k4': '', 'k5': '', 'k6': '', 'k7': '', 'k8': '', 'k9': '', 
'l0': '', 'l1': '', 'l2': '', 'l3': '', 'l4': '', 'l5': '', 'l6': '', 'l7': '', 'l8': '', 'l9': '', 
'm0': '', 'm1': '', 'm2': '', 'm3': '', 'm4': '', 'm5': '', 'm6': '', 'm7': '', 'm8': '', 'm9': '', 
'n0': '', 'n1': '', 'n2': '', 'n3': '', 'n4': '', 'n5': '', 'n6': '', 'n7':'', 'n8': '', 'n9': '', 
'o0': '', 'o1': '', 'o2': '', 'o3': '', 'o4': '', 'o5': '', 'o6': '', 'o7': '', 'o8': '', 'o9': '', 
'p0': '', 'p1': '', 'p2': '', 'p3': '', 'p4': '', 'p5': '', 'p6': '', 'p7': '', 'p8': '', 'p9': '', 
'q0': '', 'q1': '', 'q2': '', 'q3': '', 'q4': '', 'q5': '', 'q6': '', 'q7': '', 'q8': '', 'q9': '', 
'r0': '', 'r1': '', 'r2': '', 'r3': '', 'r4': '', 'r5': '', 'r6': '', 'r7': '', 'r8': '', 'r9': '',
's0': '', 's1': '', 's2': '', 's3': '', 's4': '', 's5': '', 's6': '', 's7': '', 's8': '', 's9': ''
};

let type = '';
let rotation = '';
let clearedRow = '';
let newCoordFinal = '';
let hardSqaure = [];

var level = 0;
var linesCleared = 0;
var levelProgress = 0;
var score = 0;
let state = 0;
let frameSpeed = 300;

var myInterval = null;
let iBlock = ['lb', 1, 'a5', 'b5', 'c5', 'd5'];
let jBlock = ['db', 1, 'a5', 'b5', 'c5', 'c4'];
let lBlock = ['o', 1, 'a5', 'b5', 'c5', 'c6'];
let oBlock = ['y', 1, 'a5', 'b5', 'a6', 'b6'];
let sBlock = ['g', 1, 'b4', 'b5', 'a5', 'a6'];
let zBlock = ['r', 1, 'a4', 'a5', 'b5', 'b6'];
let tBlock = ['p', 1, 'b4', 'b5', 'b6', 'a5'];
let defultPieces ={
    'iBlock': iBlock.slice(),
    'jBlock': jBlock.slice(),
    'lBlock': lBlock.slice(),
    'oBlock': oBlock.slice(),
    'sBlock': sBlock.slice(),
    'zBlock': zBlock.slice(),
    'tBlock': tBlock.slice()
    };
pieceLibrary = ['iBlock', 'jBlock', 'lBlock', 'oBlock', 'sBlock', 'zBlock', 'tBlock'];

let piece = [];
let lockedPieces = [];
let lockedCoords = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', '_0', '_1', '_2', '_3', '_4', '_5', '_6', '_7', '_8', '_9', 'a-1', 'b-1', 'c-1', 'd-1', 'e-1', 'f-1', 'g-1', 'h-1', 'i-1', 'j-1', 'k-1', 'l-1', 'm-1', 'n-1', 'o-1', 'p-1', 'q-1', 'r-1', 's-1', 'a10', 'b10', 'c10', 'd10', 'e10', 'f10', 'g10', 'h10', 'i10', 'j10', 'k10', 'l10', 'm10', 'n10', 'o10', 'p10', 'q10', 'r10', 's10'] 

let coord1 = '';
let coord2 = '';
let coord3 = '';
let coord4 = '';

let holdState = 0;
let holdPiece = [];
let holdPieceDefult = {
    'p':['y2', 'z1', 'z2', 'z3'],
    'lb':['x2', 'y2', 'z2', 'w2'],
    'db':['z1', 'z2', 'y2', 'x2'],
    'o':['z2', 'z3', 'y2', 'x2'],
    'g':['y3', 'y2', 'z2', 'z1'],
    'r':['y1', 'y2', 'z2', 'z3'],
    'y':['y2', 'y3', 'z2', 'z3'],
};

let futurePiece1 = {
    'p':['32', '41', '42', '43'],
    'lb':['22', '32', '42', '12'],
    'db':['41', '42', '32', '22'],
    'o':['42', '43', '32', '22'],
    'g':['33', '32', '42', '41'],
    'r':['31', '32', '42', '43'],
    'y':['32', '33', '42', '43'],
};

let futurePiece2 = {
    'p':['72', '81', '82', '83'],
    'lb':['62', '72', '82', '52'],
    'db':['81', '82', '72', '62'],
    'o':['82', '83', '72', '62'],
    'g':['73', '72', '82', '81'],
    'r':['71', '72', '82', '83'],
    'y':['72', '73', '82', '83'],
};


let color = '';
let holdingColor = '';
let newCoord1 = '';
let newCoord2 = '';
let newCoord3 = '';
let newCoord4 = '';
let pain = false;
let tetrisMode = false;
let colourDict = {
    'p':'tBlock',
    'lb':'iBlock',
    'db':'jBlock',
    'o':'lBlock',
    'g':'sBlock',
    'r':'zBlock',
    'y':'oBlock'
}
let painDict = {
    'p':"ff10f0",
    'r':'ff0000',
    'y':'fcff00',
    'lb':'32efdf',
    'g':'32ef4c',
    'o':'ffa500',
    'db':'323bef',
    'GRAY':'5d5d5d',
    "":'aaaaaa'
}
futurePieces = [];
let num = '';
let row = true;

function Skins(x){
    switch (x){
        case 1:
            color = {
            'lb' : "static/skin1/lightBlueSquare.png",
            'db' : "static/skin1/darkBlueSquare.png",
            'o' : "static/skin1/orangeSquare.png",
            'y' : "static/skin1/yellowSquare.png",
            'g' : "static/skin1/greenSquare.png",
            'r' : "static/skin1/redSquare.png",
            'p' : "static/skin1/pinkSquare.png",
            '' : "static/skin1/blankSquare.png",
            'GRAY' : "static/skin1/graySquare.png"
        };
            pain = false;
            tetrisMode = false;
        
            break;
        case 2:
            color = {
            'lb' : "static/tetris.com/lightBlueSquare.png",
            'db' : "static/tetris.com/darkBlueSquare.png",
            'o' : "static/tetris.com/orangeSquare.png",
            'y' : "static/tetris.com/yellowSquare.png",
            'g' : "static/tetris.com/greenSquare.png",
            'r' : "static/tetris.com/redSquare.png",
            'p' : "static/tetris.com/pinkSquare.png",
            '' : "static/tetris.com/blankSquare.png",
            'GRAY' : "static/tetris.com/graySquare.png"
        };
            tetrisMode = true;
            pain = false;
            break;
        case 3:
            //pain
            color = {
                'lb' : "static/neonSkins/lightBlueSquare.png",
                'db' : "static/neonSkins/darkBlueSquare.png",
                'o' : "static/neonSkins/orangeSquare.png",
                'y' : "static/neonSkins/yellowSquare.png",
                'g' : "static/neonSkins/greenSquare.png",
                'r' : "static/neonSkins/redSquare.png",
                'p' : "static/neonSkins/pinkSquare.png",
                '' : "static/neonSkins/blankSquare.png",
                'GRAY' : "static/neonSkins/graySquare.png"
            };
            tetrisMode = false;
            pain = true;
    }
    
}
function points(activeRows){
    switch (activeRows){
        case 1:
            score += (level * 40) + 40;
            break;
        case 2:
            score += (level * 100) + 100;
            break;
        case 3:
            score += (level * 300) + 300;
            break;
        case 4:
            score += (level * 1200) + 1200;
            break;
    }
    levelProgress += activeRows;
    linesCleared += activeRows;
    if (levelProgress >= 10){
        level ++;
        levelProgress = levelProgress - 10;
        frameSpeed -= 50;
        state = 2;
        clearInterval(myInterval);
        myInterval = setInterval(newFrame, frameSpeed);
    }
    document.getElementById('score').innerHTML = String(score);
    document.getElementById('linesCleared').innerHTML = String(linesCleared);
    document.getElementById('level').innerHTML = String(level);
}
function hold(){
    switch (holdState){
        case 0:
            for (let x = 0; x < 4; x++){
                for (let i = 1; i < 4; i++){
                    
                    var z = String.fromCharCode(119+x) + String(i);
                    if (holdPieceDefult[piece[0]].includes(z)){
                        document.getElementById(z).src = color[piece[0]];
                        if(pain == true){
                            document.getElementById(z).style.border = '1px solid #' + painDict[piece[0]]; 
                        }
 
                    }
                    else{
                        document.getElementById(z).src = color[''];
                        if(pain == true){
                            document.getElementById(z).style.border = '1px solid #' + painDict['']; 
                        }
                    }
                }
            }
            holdingColor = piece[0];
            piece = [];
            newPiece(1, null);
            holdState = 1;
            break;
        case 1:
            let oldPiece = piece[0];
            for (let x = 0; x < 4; x++){
                for (let i = 1; i < 4; i++){
                    var z = String.fromCharCode(119+x) + String(i);
                    if (holdPieceDefult[piece[0]].includes(z)){
                        document.getElementById(z).src = color[piece[0]];
                        if(pain == true){
                            document.getElementById(z).style.border = '1px solid #' + painDict[piece[0]]; 
                        }
                    }
                    else{
                        document.getElementById(z).src = color[''];
                        if(pain == true){
                            document.getElementById(z).style.border = '1px solid #' + painDict['']; 
                        }
                    }
                }
            }
            
            newPiece(0, colourDict[holdingColor]);
            holdingColor = oldPiece;
    }
}
function clearRow(){
    let rowsInMove = 0;
    for (let x = 0; x<19; x++){
        row = true;
        letter = 97 + x;
        let coordCheck = String.fromCharCode(letter);
        for (let i = 0; i<10; i ++){
            let fullCoord = coordCheck + String(i);
            if (!lockedCoords.includes(fullCoord)){
                row = false;
            }
        }
        if (row == true){
            for (let i = 0; i<10; i ++){
                fullCoordFinal = coordCheck + String(i);
                board[fullCoordFinal] = "";
                let removeCoord = lockedCoords.indexOf(fullCoordFinal);
                lockedCoords.splice(removeCoord, 1);
                clearedRow = fullCoordFinal[0];
                board[fullCoordFinal] = "";

            }
            for (let x = 58; x < lockedCoords.length; x++){
                if (lockedCoords[x][0].charCodeAt() < clearedRow.charCodeAt()){
                    newCoord = (lockedCoords[x][0].charCodeAt() + 1);
                    newCoordFinal = String.fromCharCode(newCoord) + lockedCoords[x][1]
                    lockedCoords[x] = newCoordFinal;
                    for (let lock = 0; lock < lockedPieces.length; lock++){
                        for (let x = 2; x < lockedPieces[lock].length; x ++){
                            if (lockedPieces[lock][x].charCodeAt() < clearedRow.charCodeAt()){
                                lockedPieces[lock][x] == newCoordFinal;
                            }
                        }
                    }

                }
                
            }
            rowsInMove ++;

        }
    }
    points(rowsInMove);
}
function rotate(){
    switch (piece[0]){
        case 'o':
            switch (piece[1]){
                case 1:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 + 1) + String(Number(piece[3][1]) - 1);

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 - 2) + String(Number(piece[3][1]) + 1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 1) + String(Number(piece[3][1]) + 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 2;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard();
                    break;

                case 2:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 +1) + String(Number(piece[3][1]));

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3) + String(Number(piece[3][1]) - 1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 1) + String(Number(piece[3][1]));

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 3;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    
                    loadPieces();
                    updateBoard();
                    break;

                case 3:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 -1) + String(Number(piece[3][1]) + 1);

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 + 2) + String(Number(piece[3][1]) - 1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 1) + String(Number(piece[3][1]) - 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 4;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    
                    loadPieces();
                    updateBoard(); 
                    break;

                case 4:
                    type = piece [0];
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 -1) + String(Number(piece[3][1]));

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3) + String(Number(piece[3][1]));

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 1) + String(Number(piece[3][1]) + 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 1;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard(); 
                    break;
            }
            break;
        case 'db':
            switch (piece[1]){
                case 1:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 + 1) + String(Number(piece[3][1]) - 1);

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3) + String(Number(piece[3][1]) + 1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 1) + String(Number(piece[3][1]) + 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 2;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard();
                    break;

                case 2:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 +1) + String(Number(piece[3][1]));

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 -2) + String(Number(piece[3][1]) + 1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 1) + String(Number(piece[3][1]));

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 3;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    
                    loadPieces();
                    updateBoard();
                    break;

                case 3:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 -1) + String(Number(piece[3][1]) + 1);

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 ) + String(Number(piece[3][1]) - 1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 1) + String(Number(piece[3][1]) - 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 4;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }

                    
                    loadPieces();
                    updateBoard(); 
                    break;

                case 4:
                    type = piece [0];
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 - 1) + String(Number(piece[3][1]));

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 + 2) + String(Number(piece[3][1]));

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 1) + String(Number(piece[3][1]) -1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 1;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard(); 
                    break;
            }
            break;
        case 'lb':
            switch (piece[1]){
                case 1:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 + 1) + String(Number(piece[3][1]) - 1);

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 - 1) + String(Number(piece[3][1]) + 1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 2) + String(Number(piece[3][1]) + 2);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 2;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard();
                    break;

                case 2:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 -1) + String(Number(piece[3][1]));

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 + 1) + String(Number(piece[3][1]));

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 2) + String(Number(piece[3][1]));

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 1;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }

                    
                    loadPieces();
                    updateBoard();
                    break;
                }
            break;
        case 'g':
            switch (piece[1]){
                case 1:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 - 1) + String(Number(piece[3][1]) - 1);

                    newCoord2 = piece[3]
                    newCoord3 = piece[4];

                    
                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 1) + String(Number(piece[3][1]) - 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 2;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard();
                    break;

                case 2:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 + 1) + String(Number(piece[3][1])-1);

                    newCoord2 = piece[3]
                    
                    newCoord3 = piece[4];

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 1) + String(Number(piece[3][1]) + 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 1;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    
                    loadPieces();
                    updateBoard();
                    break;
                }
            break;
        case 'r':
            switch (piece[1]){
                case 1:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1) + String(Number(piece[3][1]) + 1);

                    newCoord2 = piece[3]
                    newCoord3 = piece[4];

                    
                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 2) + String(Number(piece[3][1]) + 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 2;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }

                    loadPieces();
                    updateBoard();
                    break;

                case 2:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1) + String(Number(piece[3][1]) - 1);

                    newCoord2 = piece[3]
                    
                    newCoord3 = piece[4];

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 2) + String(Number(piece[3][1]) +1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 1;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    
                    loadPieces();
                    updateBoard();
                    break;
                }
            break;
        case 'p':
            switch (piece[1]){
                case 1:
                    type = piece [0];
                    
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 + 1) + String(Number(piece[3][1]));

                    newCoord2 = piece[3]
                    newCoord3 = piece[4];
                    newCoord4 = piece[5];
                    
                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 2;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard();
                    break;

                case 2:
                    type = piece [0];
                    
                    //coord 1
                    newCoord1 = piece[2];
                    newCoord2 = piece[3];
                    newCoord3 = piece[4];
                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 + 1) + String(Number(piece[3][1]) - 1);

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 3;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    
                    loadPieces();
                    updateBoard();
                    break;

                case 3:
                    type = piece [0];
                    
                    //coord 1
                    newCoord1 = piece[2];
                    newCoord2 = piece[3]
                    newCoord4 = piece[5];
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 - 1) + String(Number(piece[3][1]));

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 4;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    
                    loadPieces();
                    updateBoard(); 
                    break;

                case 4:
                    type = piece [0];
                    //coord 1
                    coord1 = piece[2][0].charCodeAt();
                    newCoord1 = String.fromCharCode(coord1 - 1) + String(Number(piece[3][1]) - 1);

                    newCoord2 = piece[3]
                    
                    coord3 = piece[4][0].charCodeAt();
                    newCoord3 = String.fromCharCode(coord3 + 1) + String(Number(piece[3][1]) +1);

                    coord4 = piece[5][0].charCodeAt();
                    newCoord4 = String.fromCharCode(coord4 - 1) + String(Number(piece[3][1]));

                    for (let x = 2; x < piece.length; x++){
                        board[piece[x]] = '';
                    }

                    if (!lockedCoords.includes(newCoord1) && !lockedCoords.includes(newCoord2) &&  !lockedCoords.includes(newCoord3) && !lockedCoords.includes(newCoord4)){
                        rotation = 1;
                        piece = [type, rotation, newCoord1, newCoord2, newCoord3, newCoord4];
                        
                    }
                    loadPieces();
                    updateBoard(); 
                    break;
            }
            break;
        }
}
function newPiece(state, holdColor){

    iBlock = ['lb', 1, 'a5', 'b5', 'c5', 'd5'];
    jBlock = ['db', 1, 'a5', 'b5', 'c5', 'c4'];
    lBlock = ['o', 1, 'a5', 'b5', 'c5', 'c6'];
    oBlock = ['y', 1, 'a5', 'b5', 'a6', 'b6'];
    sBlock = ['g', 1, 'b4', 'b5', 'a5', 'a6'];
    zBlock = ['r', 1, 'a4', 'a5', 'b5', 'b6'];
    tBlock = ['p', 1, 'b4', 'b5', 'b6', 'a5'];

    defultPieces = {
        'iBlock': iBlock.slice(),
        'jBlock': jBlock.slice(),
        'lBlock': lBlock.slice(),
        'oBlock': oBlock.slice(),
        'sBlock': sBlock.slice(),
        'zBlock': zBlock.slice(),
        'tBlock': tBlock.slice()};

    num = Math.floor(Math.random() * 7) + 1;

    switch(state){
        case 0:
            piece = [];
            piece = defultPieces[holdColor];
            break;
        case 1:
            piece = [];
            piece = futurePieces[0].slice();
            futurePieces.splice(0,1);
            futurePieces[1] = defultPieces[pieceLibrary[num-1]].slice();
            break;

        case 2:
            lockedPieces.push(piece);
            for (let x = 2; x < piece.length; x++){
                lockedCoords.push(piece[x]);
            }
            piece = [];
            piece = futurePieces[0].slice();
            futurePieces.splice(0,1);
            futurePieces[1] = defultPieces[pieceLibrary[num-1]].slice();
            if (lockedCoords.includes(piece[2]) || lockedCoords.includes(piece[3]) || lockedCoords.includes(piece[4]) || lockedCoords.includes(piece[5])){
                GameOver();
            }

            break;
    }


    clearRow();
    loadPieces();
    updateBoard();
}
function GameOver(){
    state = 3;
    stopFrames();
}
function HardDrop(){
    let newCoord = [];
    let run = true;
    let test = 0;
    let oldCoord = [];
    while (run == true){
        test ++;
        newCoord = [];
        for (let x = 2; x < piece.length; x++){
            let coord = piece[x][0].charCodeAt();
            newCoord.push(String.fromCharCode(coord + test) + String(piece[x][1]));
            if (!lockedCoords.includes(newCoord[x-2]) && run == true){
                run = true;
            }
            if (lockedCoords.includes(newCoord[x-2])){

                run = false;
            }

        } 
                    
        if (run == true){
            oldCoord = newCoord;
        }
    }
    hardSqaure = oldCoord;
}
function Drop(){
    for (let x = 2; x < piece.length; x++){
        board[piece[x]] = "";
        piece[x] = hardSqaure[x-2];
    }
    newPiece(2,null);
}
function newFrame(){

    let newCoord = [];
    let run = true;
    for (let x = 2; x < piece.length; x++){
        let coord = piece[x][0].charCodeAt();
        newCoord.push(String.fromCharCode(coord + 1) + String(piece[x][1]));
        if (!lockedCoords.includes(newCoord[x-2]) && run == true){
            run = true;
        }
        else if (lockedCoords.includes(newCoord[x-2])){

            run = false;
        }
    } 
    if (run == true){
        for (let x = 2; x < piece.length; x++){
            board[piece[x]] = "";
            piece[x] = newCoord[x-2];

        }
    }
    else if (run == false){
        newPiece(2, null);
    }
    loadPieces();
    updateBoard();
}
function right(){
    let newCoord = [];
    let run = true;
    for (let x = 2; x < piece.length; x++){
        let coord = piece[x][0].charCodeAt();
        newCoord.push(String.fromCharCode(coord) + String(Number(piece[x][1]) + Number(1)));
        if (!lockedCoords.includes(newCoord[x-2]) && run == true && Number(piece[x][1]) + Number(1) != 10){
            run = true;
        }
        else if (lockedCoords.includes(newCoord[x-2]) || Number(piece[x][1]) + Number(1) == 10){
            run = false;
        }
    } 
    if (run == true){
        for (let x = 2; x < piece.length; x++){
            board[piece[x]] = "";
            piece[x] = newCoord[x-2];
        }
    }
    loadPieces();
    updateBoard();
}
function left(){
    let newCoord = [];
    let run = true;
    for (let x = 2; x < piece.length; x++){
        let coord = piece[x][0].charCodeAt();
        newCoord.push(String.fromCharCode(coord) + String(Number(piece[x][1]) - Number(1)));
        if (!lockedCoords.includes(newCoord[x-2]) && run == true && (Number(piece[x][1]) - Number(1)) != -1){
            run = true;
        }
        else if (lockedCoords.includes(newCoord[x-2]) || Number(piece[x][1]) - Number(1) == -1){
            run = false;
        }
    } 
    if (run == true){
        for (let x = 2; x < piece.length; x++){
            board[piece[x]] = "";
            piece[x] = newCoord[x-2];
        }
    }
    loadPieces();
    updateBoard();
}
function loadPieces(){
    HardDrop();
    for (let lock = 0; lock < lockedPieces.length; lock++){
        for (let x = 2; x < lockedPieces[lock].length; x ++){
            part = lockedPieces[lock][0];
            board[lockedPieces[lock][x]] = part;
        }
    }
    for (let x = 0; x<19; x++){
        for (let i = 0; i < 10; i ++){
            var z = String.fromCharCode(97+x) + String(i);
            if (!lockedCoords.includes(z) && !piece.includes(z)){
                board[z] = "";
            }
        }
    }
    for (let x = 0; x < hardSqaure.length; x ++){
        board[hardSqaure[x]] = 'GRAY';
    }
    for (let x = 2; x < piece.length; x++){
        part = piece[0];
        board[piece[x]] = part;
    }

}
function updateBoard(){
    for (let x = 0; x<19; x++){
        for (let i = 0; i < 10; i ++){
            var z = String.fromCharCode(97+x) + String(i);
            document.getElementById(z).src = color[board[z]];
            if (pain == true){
                document.getElementById(z).style.border = '1px solid #' + painDict[board[z]];  
            }
            else if (tetrisMode = true){
                document.getElementById(z).style.border = '1px solid black'; 
            }
            else{
                document.getElementById(z).style.border = '1px solid gray'; 
            }

        }
    }
    for (let x = 1; x<9; x++){
        for (let i = 1; i<4; i++){
            var z = String(x) + String(i);
            if (futurePiece1[futurePieces[0][0]].includes(z)){
                document.getElementById(z).src = color[futurePieces[0][0]];
                if (pain == true){
                    document.getElementById(z).style.border = '1px solid #' + painDict[futurePieces[0][0]];  
                }

            }
            else if (futurePiece2[futurePieces[1][0]].includes(z)){
                document.getElementById(z).src = color[futurePieces[1][0]];
                if (pain == true){
                    document.getElementById(z).style.border = '1px solid #' + painDict[futurePieces[1][0]];  
                }

            }
            else{
                document.getElementById(z).src = color[''];
                if (pain == true){
                    document.getElementById(z).style.border = '1px solid #' + painDict[""];  
                }

            }
            if (tetrisMode == true){
                document.getElementById(z).style.border = '1px solid black'; 
            }
            else if (pain == false){
                document.getElementById(z).style.border = '1px solid gray'; 
            }


        }
    }
}
document.addEventListener('keydown', function(event) {
    if (state == 2){
    switch(event.keyCode){
        //Space
        case 32:
            Drop();
            break;
        //Left
        case 37:
            left();
            break;
        //Up
        case 38:
            rotate();
            break;
        //Right
        case 39:
            right();
            break;
        //Down
        case 40:
            newFrame();
            loadPieces();
            updateBoard();
            break;
        //X key
        case 88:
            rotate();
            break;
        case 67:
            hold();
            break;
        //space
        //shift
        //x
    }
}
    //z key
    if(event.keyCode == 90){
        stopFrames();
    }
    


}, true);
function stopFrames(){
    if (state == 0){
        newPiece(2, null);
        myInterval = setInterval(newFrame, frameSpeed);
        state = 2;
    }
    else if (state == 1){
        myInterval = setInterval(newFrame, frameSpeed);
        document.getElementById('grid').style.opacity = '100%';
        state = 2;
    }
    else if (state == 2){
        clearInterval(myInterval);
        document.getElementById('grid').style.opacity = '50%';
        state = 1;
    }
    else if (state == 3){
        clearInterval(myInterval);
        document.getElementById('grid').style.opacity = '50%';

    }
}
function startPieces(){
    num = Math.floor(Math.random() * 7) + 1;
    futurePieces[0] = defultPieces[pieceLibrary[num-1]]
    num = Math.floor(Math.random() * 7) + 1;
    futurePieces[1] = defultPieces[pieceLibrary[num-1]]
}


if(document.getElementById('skin').innerHTML == 'deafult'){
    Skins(1);
}
else if(document.getElementById('skin').innerHTML == 'ogtetris'){
    Skins(2);
}
else if (document.getElementById('skin').innerHTML == 'borderless'){
    Skins(3);
}
startPieces();