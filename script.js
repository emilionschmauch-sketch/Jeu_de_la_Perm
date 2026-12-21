
        let j1=1;
        let j2=0;
        let joueurTransformation = null;
        let nb_figure_j1 = 0;
        let nb_figure_j2 = 0;
        let reservation=1;
        let nb_resa=0;
        let joueurReservation = null;
        let fermés_restants=0;
        let droit_2points_j1=true;
        let droit_2points_j2=true;
        let droit_1pfigure_j1=true;
        let droit_1pfigure_j2=true;
        let skin_j1 = document.getElementById('skin_j1').value;
        let skin_j2 = document.getElementById('skin_j2').value;
        let destruction=0
        let joueurSacrifice = null;
        let ouverture=0;
        document.getElementById('skin_j1').addEventListener('input', function() {
            skin_j1 = this.value;
        });
        document.getElementById('skin_j2').addEventListener('input', function() {
            skin_j2 = this.value;
        });
        genererGrille();
        function genererGrille() {
            nb_figure_j1 = 0;
            nb_figure_j2 = 0;
            droit_2points_j1=true;
            droit_1pfigure_j2=true;
            document.getElementById('coups-j1').innerHTML = "1";
            document.getElementById('coups-j2').innerHTML = "0";
            j1=1;
            j2=0;
            document.getElementById('grille').innerHTML = "";
            const ligne = document.getElementById('ligne').value;
            const colonne = document.getElementById('colonne').value;
            const grille = document.createElement('table');
            grille.style="text-align: center; border-collapse: collapse; margin: 0 auto;";
            grille.style.border="1px solid black";
            for (let i = 0; i < ligne; i++) {
                const tr = document.createElement('tr');
                tr.style.border="1px solid black";
                for (let j = 0; j < colonne; j++) {
                    const td = document.createElement('td');
                    td.style="width: 30px; height: 30px; border: 1px solid black; text-align: center; font-size: 20px;";
                    td.textContent = " ";
                    td.addEventListener('click', premierTourClick);
                    tr.appendChild(td);
                }
                grille.appendChild(tr);
            }
            document.getElementById('grille').appendChild(grille);
        }
        
        function jouer(element){
            if(element.textContent === " " || element.textContent === "∞"){
                const reservationInfini = element.textContent === "∞";
                let skip=false;
                if(j1<=j2 && !(element.style.backgroundColor === "gold")){
                    deSelectionner();
                    element.textContent=skin_j2;
                    if (reservationInfini) {
                        element.classList.add("reservation-infinie-remplie");
                    }
                    droit_2points_j2=true;
                    droit_1pfigure_j1=true;
                    j1++;
                    if (est_victoire(skin_j2)) {
                        for (let td of document.querySelectorAll('td')) {
                    td.removeEventListener('click', jouerClick);
                }
                    setTimeout(() => {
                            alert("Le joueur "+skin_j2+" a gagné !");
                        }, 100);
                    }
                    document.getElementById('coups-j2').textContent = parseInt(document.getElementById('coups-j2').textContent) - 1;
                    if (document.getElementById('coups-j2').textContent == "0" && document.getElementById('coups-j1').textContent === "0") {
                        document.getElementById('coups-j1').textContent = parseInt(document.getElementById('coups-j1').textContent) + 1;
                    }
                    
                    if (fermés_restants > 0){
                        element.classList.add("utilisé");
                        fermés_restants--;
                    }
                    
                    skip=true;
                    
                    
                }
                else if(j2<j1 && !(element.style.backgroundColor === "purple") && skip===false){
                    deSelectionner();
                    element.textContent=skin_j1;
                    if (reservationInfini) {
                        element.classList.add("reservation-infinie-remplie");
                    }
                    j2++;
                    if (est_victoire(skin_j1)) {
                        for (let td of document.querySelectorAll('td')) {
                    td.removeEventListener('click', jouerClick);
                }
                        setTimeout(() => {
                            alert("Le joueur " + skin_j1 + " a gagné !");
                        }, 100);
                    }
                    document.getElementById('coups-j1').textContent = parseInt(document.getElementById('coups-j1').textContent) - 1;
                        if (document.getElementById('coups-j1').textContent == "0" && document.getElementById('coups-j2').textContent === "0") {
                            document.getElementById('coups-j2').textContent = parseInt(document.getElementById('coups-j2').textContent) + 1;
                        }
                        if (fermés_restants > 0){
                        element.classList.add("utilisé");
                        fermés_restants--;
                    }
                    
                    
                }
            }
            else{
                if (element.classList.contains("selectionner")||element.classList.contains("utilisé")){
                    element.classList.remove("selectionner");
                }
                else {
                    element.classList.add("selectionner");
                }
            
            }
        skip=false;

        }
        function jouerClick(e){
    jouer(e.currentTarget);
}

    function selectionner(){
        const cases = document.querySelectorAll('td.selectionner');
        let firstContent = null;
        let allSamePlayer = true;
        
        cases.forEach(c => {
            if (firstContent === null) {
                firstContent = c.textContent;
            } else if (c.textContent !== firstContent || c.textContent === " ") {
                allSamePlayer = false;
                
            }
        });
        if (!allSamePlayer) {
            alert("Veuillez sélectionner des points du même joueur");
        }
        
            if (document.getElementById('selectionner').value == "1"){
                if (estAngle(Array.from(cases))){
                   
                    
                    if (firstContent == skin_j2){
                         if (droit_2points_j1) {
                        j1-=2;
                        document.getElementById('coups-j2').textContent = parseInt(document.getElementById('coups-j2').textContent) + 2;
                        droit_2points_j1=false;
                        figure_realise(Array.from(cases), firstContent);
                         
                    }
                        else {
                            alert("Vous avez déjà utilisé votre droit aux +2 points pour ce tour");
                        }  
                        }
                    else if (firstContent == skin_j1){
                            if (droit_2points_j2) {
                        j2-=2;
                        document.getElementById('coups-j1').textContent = parseInt(document.getElementById('coups-j1').textContent) + 2;
                        droit_2points_j2=false;
                        figure_realise(Array.from(cases), firstContent);
                            }
                            else {
                                alert("Vous avez déjà utilisé votre droit aux +2 points pour ce tour");
                            }
                    }
                
                }
            
                else {
                    alert("Les points ne forment pas un angle");
                }
            
        }
            else if (document.getElementById('selectionner').value == "2"){
                if (est_transformation(Array.from(cases))){
                    figure_realise(Array.from(cases), firstContent);
                    joueurTransformation = firstContent;

for (let td of document.querySelectorAll('td')) {
    td.addEventListener('click', transformationClick);
}

}
                else {
                    alert("Les points ne forment pas une transformation");
                }
            }
            else if (document.getElementById('selectionner').value == "3"){
                if (est_5_point_en_zigzag(Array.from(cases))){
                    if (firstContent == skin_j2){
                        if (droit_1pfigure_j2){
                        figure_realise(Array.from(cases), firstContent);
                        j1-=nb_figure_j1;
                        document.getElementById('coups-j2').textContent = parseInt(document.getElementById('coups-j2').textContent) + nb_figure_j1;
                        droit_1pfigure_j2=false;
                    }
                        else {
                            alert("Vous avez déjà utilisé 1 point/figure cette partie-ci")
                        }
                    }
                    else if (firstContent == skin_j1){
                        if (droit_1pfigure_j1){
                        figure_realise(Array.from(cases), firstContent);
                        j2-=nb_figure_j2;
                        document.getElementById('coups-j1').textContent = parseInt(document.getElementById('coups-j1').textContent) + nb_figure_j2;
                            droit_1pfigure_j1=false;
                    }
                        else {
                             alert("Vous avez déjà utilisé 1 point/figure cette partie-ci")

                        }                    
                    }
                }
            
                else {
                    alert("Les points ne forment 1 point/figure");
                }
            }
            else if (document.getElementById('selectionner').value == "4"){
                if (est_reservation(Array.from(cases))){
                    figure_realise(Array.from(cases), firstContent);
                    joueurReservation = firstContent;
                    
                    for (let td of document.querySelectorAll('td')) {
                    td.removeEventListener('click', jouerClick);
                }
                    for (let td of document.querySelectorAll('td')) {
                    td.addEventListener('click', reservationClickInfini);
                }
                nb_resa=2*est_reservation(Array.from(cases));

                if (joueurReservation===skin_j1){
        document.getElementById('reservations-j1').style.display = 'block';
        document.getElementById('t_reservations-j1').style.display = 'block';
        document.getElementById('reservations-j1').textContent = nb_resa;
    }
    else if (joueurReservation===skin_j2){
        document.getElementById('reservations-j2').style.display = 'block';
        document.getElementById('t_reservations-j2').style.display = 'block';
        document.getElementById('reservations-j2').textContent = nb_resa;
    }
                }
            
                else {
                    alert("Les points ne forment pas une réservation");
                }
            }
            if (document.getElementById('selectionner').value == "5"){
                if (est_rase_board(Array.from(cases))){
                    document.querySelectorAll('td.utilisé').forEach(td => {
                        viderPoint(td);
                        td.classList.remove("utilisé");
                    });
                    figure_realise(Array.from(cases), firstContent);
                }
                else {
                    alert("Cette figure n'est pas un rase-board");
                }
            }
            if (document.getElementById('selectionner').value == "6"){
                if (est_troisfermés(Array.from(cases))){
                    figure_realise(Array.from(cases), firstContent);
                    if (firstContent == skin_j2){
                        j1-=3;
                        document.getElementById('coups-j2').textContent = parseInt(document.getElementById('coups-j2').textContent) + 3;
                    }
                    else if (firstContent == skin_j1){
                        j2-=3;
                        document.getElementById('coups-j1').textContent = parseInt(document.getElementById('coups-j1').textContent) + 3;
                    }
                    fermés_restants=3;
                }
            
                else {
                    alert("Les points ne forment pas la figure des +3 fermés");
                }
            }
            if (document.getElementById('selectionner').value == "7"){
                if (est_reservation_fig(Array.from(cases))){
                    figure_realise(Array.from(cases), firstContent);
                    joueurReservation = firstContent;
                    
                    
                    for (let td of document.querySelectorAll('td')) {
                    td.removeEventListener('click', jouerClick);
                }
                    for (let td of document.querySelectorAll('td')) {
                    td.addEventListener('click', reservationClick);
                }
                if (firstContent == skin_j2){
                        nb_resa=nb_figure_j1;
                    }
                    else if (firstContent == skin_j1){
                        nb_resa=nb_figure_j2;
                    }
                    if (joueurReservation===skin_j1){
        document.getElementById('reservations-j1').style.display = 'block';
        document.getElementById('t_reservations-j1').style.display = 'block';
        document.getElementById('reservations-j1').textContent = nb_resa;
    }
    else if (joueurReservation===skin_j2){
        document.getElementById('reservations-j2').style.display = 'block';
        document.getElementById('t_reservations-j2').style.display = 'block';
        document.getElementById('reservations-j2').textContent = nb_resa;
    }
                }
            
                else {
                    alert("Les points ne forment pas une réservation/figure");
                }
            }
            if (document.getElementById('selectionner').value == "8"){
                if (est_destruction(Array.from(cases))){
                    figure_realise(Array.from(cases), firstContent);
                    destruction=0;
                    for (let td of document.querySelectorAll('td')) {
                    td.removeEventListener('click', jouerClick);
                }
                    for (let td of document.querySelectorAll('td')) {
                    td.addEventListener('click', destructionClick);
                }
                }
            
                else {
                    alert("Les points ne forment pas une figure de destruction");
                }
            }
            if (document.getElementById('selectionner').value == "9"){
                if (est_sacrifice_ouverture(Array.from(cases))){
                    figure_realise(Array.from(cases), firstContent);
                    destruction=0;
                    ouverture=0;
                    joueurSacrifice = firstContent;
                    for (let td of document.querySelectorAll('td')) {
                    td.removeEventListener('click', jouerClick);
                }
                    for (let td of document.querySelectorAll('td')) {
                    td.addEventListener('click', sacrificeClick);
                }
                }
            
                else {
                    alert("Les points ne forment pas une figure de sacrifice pour ouverture");
                }
            }
        document.getElementById('selectionner').value = "";}
    

    function figure_realise(cases, joueur){
        if(joueur == skin_j2){
            nb_figure_j1++;
        }
        else if(joueur == skin_j1){
            nb_figure_j2++;
        }

            cases.forEach(c => {
                c.classList.remove("selectionner");
                c.classList.add("utilisé");

                
            });
        }
    
    function premierTourClick(e){
        premierTour(e.currentTarget);
    }
    function premierTour(element) {
        element.textContent = skin_j1;
        element.classList.add("utilisé");
        j2++;
        document.getElementById('coups-j1').textContent = parseInt(document.getElementById('coups-j1').textContent) - 1;
        document.getElementById('coups-j2').textContent = parseInt(document.getElementById('coups-j2').textContent) + 1;
        document.querySelectorAll("td").forEach((td) => {
            td.removeEventListener('click', premierTourClick);
        });
        document.querySelectorAll("td").forEach((td) => {
            td.addEventListener('click', jouerClick);
        });
    
   }     

        function deSelectionner(){
            const cases = document.querySelectorAll('#grille td');
            cases.forEach(c => {
                if(c.classList.contains("selectionner")){
                    c.classList.remove("selectionner");
                }
            });
        }
        function getCoords(td) {
            const row = td.parentElement.rowIndex;
            const col = td.cellIndex;
            return { row, col };
        }

function AfficherAide() {
    if (document.getElementById('aide-mémoire').style.display === 'none') {
    const aide = document.getElementById('aide-mémoire');
        aide.style.display = 'block';
        setTimeout(() => {
            document.addEventListener('click', cacherAide);
        }, 100);
    }
}
function cacherAide(){
    const aide = document.getElementById('aide-mémoire');
    aide.style.display = 'none';
    document.removeEventListener('click', cacherAide);
}
        function estAngle(cases){
    if(cases.length !== 3) return false;

    const coords = cases.map(c => getCoords(c));

    function adjacent(a,b){
        return (
            (Math.abs(a.row - b.row) === 1 && a.col === b.col) ||
            (Math.abs(a.col - b.col) === 1 && a.row === b.row)
        );
    }

    // tester chaque point comme centre potentiel
    for(let i=0;i<3;i++){
        let centre = coords[i];
        let autres = coords.filter((_,idx)=>idx!==i);

        if(adjacent(centre, autres[0]) && adjacent(centre, autres[1])){
            return true;
        }
    }

    return false;
}
function est_transformation(cases){
    if(cases.length !== 4) return false;

    // modèle de base
    let baseShape = [
        [0,0],[0,1],
        [1,0],[1,2]
    ];

    function getCoords(td){
        const tr = td.parentElement;
        const table = tr.parentElement;
        return {
            row: Array.from(table.children).indexOf(tr),
            col: Array.from(tr.children).indexOf(td)
        };
    }

    let coords = cases.map(c => {
        let p = getCoords(c);
        return [p.row, p.col];
    });

    // normalise coordonnées
    function normalize(shape){
        let minR = Math.min(...shape.map(p=>p[0]));
        let minC = Math.min(...shape.map(p=>p[1]));
        return shape
            .map(p=>[p[0]-minR, p[1]-minC])
            .sort((a,b)=> a[0]-b[0] || a[1]-b[1]);
    }

    // rotation 90°
    function rotate(shape){
        return shape.map(([r,c]) => [c, -r]);
    }

    // miroir horizontal
    function mirror(shape){
        return shape.map(([r,c]) => [r, -c]);
    }

    function sameShape(a,b){
        return JSON.stringify(a) === JSON.stringify(b);
    }

    let target = normalize(coords);

    let variants = [];
    let shape = baseShape;

    // 4 rotations
    for(let i=0;i<4;i++){
        variants.push(normalize(shape));
        variants.push(normalize(mirror(shape)));
        shape = rotate(shape);
    }

    return variants.some(v => sameShape(v,target));
}
function transformation(td, joueur){
    if (!(td.textContent === joueur)&&!(td.textContent === " ")) {
    
    td.textContent = joueur;
    td.classList.remove("utilisé");
    setTimeout(() => {
        td.classList.remove("selectionner");
    }, 1);
    if (est_victoire(skin_j1)) {
                    setTimeout(() => {
                            alert("Le joueur "+skin_j1+" a gagné !");
                        }, 100);
                    }
    if (est_victoire(skin_j2)) {
                    setTimeout(() => {
                            alert("Le joueur "+skin_j2+" a gagné !");
                        }, 100);
                    }
                for (let td of document.querySelectorAll('td')){
        td.removeEventListener('click', transformationClick);
    }
    if (est_victoire(skin_j1) || est_victoire(skin_j2)) {
        for (let td of document.querySelectorAll('td')) {
                    td.removeEventListener('click', jouerClick);
                }
    }
                }         
                else {
                    alert("Vous devez sélectionner un point de votre adversaire pour la transformation");
                }
}

function transformationClick(e){
    transformation(e.currentTarget, joueurTransformation);
}
function reservationClick(e){
    
    if (e.currentTarget.textContent === " "){
        if (joueurReservation === skin_j2){
            if (e.currentTarget.style.backgroundColor !== "purple") {
                if (e.currentTarget.style.backgroundColor !== "gold") {
                e.currentTarget.style.backgroundColor = "purple";
                if (reservation < nb_resa){
            reservation++;
            document.getElementById('reservations-j2').textContent = parseInt(document.getElementById('reservations-j2').textContent) - 1;
            
                }
                 else {
           for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', reservationClick);
            td.addEventListener('click', jouerClick);
        }
        reservation=1;
            document.getElementById('reservations-j2').textContent = parseInt(document.getElementById('reservations-j2').textContent) - 1;
            setTimeout(() => {
                document.getElementById("reservations-j2").style.display = 'none';
                document.getElementById("t_reservations-j2").style.display = 'none';
            }, 500);
        
    }
            }
            else {
                e.currentTarget.style.backgroundColor = "";
                if (reservation < nb_resa){
            reservation++;
            document.getElementById('reservations-j2').textContent = parseInt(document.getElementById('reservations-j2').textContent) - 1;
            
                }
                 else {
           for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', reservationClick);
            td.addEventListener('click', jouerClick);
        }
        reservation=1;
            document.getElementById('reservations-j2').textContent = parseInt(document.getElementById('reservations-j2').textContent) - 1;
            setTimeout(() => {
                document.getElementById("reservations-j2").style.display = 'none';
                document.getElementById("t_reservations-j2").style.display = 'none';
            }, 500);
        
    }
            }
        }
    }
        else if (joueurReservation === skin_j1){
            if (e.currentTarget.style.backgroundColor !== "gold") {
                if (e.currentTarget.style.backgroundColor !== "purple") {
                e.currentTarget.style.backgroundColor = "gold";
                if (reservation < nb_resa){
            reservation++;
            document.getElementById('reservations-j1').textContent = parseInt(document.getElementById('reservations-j1').textContent) - 1;
            
                }
                 else {
           for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', reservationClick);
            td.addEventListener('click', jouerClick);
        }
        reservation=1;
            document.getElementById('reservations-j1').textContent = parseInt(document.getElementById('reservations-j1').textContent) - 1;
            setTimeout(() => {
                document.getElementById("reservations-j1").style.display = 'none';
                document.getElementById("t_reservations-j1").style.display = 'none';
            }, 500);
        
    }
            }
            else {
                e.currentTarget.style.backgroundColor = "";
                if (reservation < nb_resa){
            reservation++;
            document.getElementById('reservations-j1').textContent = parseInt(document.getElementById('reservations-j1').textContent) - 1;
            
                }
                 else {
           for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', reservationClick);
            td.addEventListener('click', jouerClick);
        }
        reservation=1;
            document.getElementById('reservations-j1').textContent = parseInt(document.getElementById('reservations-j1').textContent) - 1;
            setTimeout(() => {
                document.getElementById("reservations-j1").style.display = 'none';
                document.getElementById("t_reservations-j1").style.display = 'none';
            }, 500);
        
    }
            }
        }
        
           
       
    }

    }
}

function reservationClickInfini(e){
    
    if (e.currentTarget.textContent === " "){
        e.currentTarget.textContent="∞";
        if (joueurReservation === skin_j2){
            if (e.currentTarget.style.backgroundColor !== "purple") {
                if (e.currentTarget.style.backgroundColor !== "gold") {
                e.currentTarget.style.backgroundColor = "purple";
                if (reservation < nb_resa){
            reservation++;
            document.getElementById('reservations-j2').textContent = parseInt(document.getElementById('reservations-j2').textContent) - 1;
            
                }
                 else {
           for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', reservationClickInfini);
            td.addEventListener('click', jouerClick);
        }
        reservation=1;
            document.getElementById('reservations-j2').textContent = parseInt(document.getElementById('reservations-j2').textContent) - 1;
            setTimeout(() => {
                document.getElementById("reservations-j2").style.display = 'none';
                document.getElementById("t_reservations-j2").style.display = 'none';
            }, 500);
        
    }
            }
            
        }
    }
        else if (joueurReservation === skin_j1){
            if (e.currentTarget.style.backgroundColor !== "gold") {
                if (e.currentTarget.style.backgroundColor !== "purple") {
                e.currentTarget.style.backgroundColor = "gold";
                if (reservation < nb_resa){
            reservation++;
            document.getElementById('reservations-j1').textContent = parseInt(document.getElementById('reservations-j1').textContent) - 1;
            
                }
                 else {
           for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', reservationClickInfini);
            td.addEventListener('click', jouerClick);
        }
        reservation=1;
            document.getElementById('reservations-j1').textContent = parseInt(document.getElementById('reservations-j1').textContent) - 1;
            setTimeout(() => {
                document.getElementById("reservations-j1").style.display = 'none';
                document.getElementById("t_reservations-j1").style.display = 'none';
            }, 500);
        
    }
            }
            
        }
    }
}
}

function destructionClick(e){
    if (!(e.currentTarget.textContent === " ")) {
    destruction2(e.currentTarget);
    if (destruction===1){
        for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', destructionClick);
            td.addEventListener('click', jouerClick);
        }
        destruction=0;
    }
    else {
        destruction++;
    }
}}
function destruction2(td){
    viderPoint(td);
    td.classList.remove("utilisé");
    setTimeout(() => {
        td.classList.remove("selectionner");
    }, 1);
}
function viderPoint(td){
    if (td.classList.contains("reservation-infinie-remplie")) {
        td.textContent = "∞";
        td.classList.remove("reservation-infinie-remplie");
    }
    else {
        td.textContent = " ";
    }
}
function sacrificeClick(e){
    if (e.currentTarget.textContent === joueurSacrifice) {
    destruction2(e.currentTarget);
    if (destruction===1){
        for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', sacrificeClick);
            td.addEventListener('click', ouvertureClick);
        }
        destruction=0;
    }
    else {
        destruction++;
    }
}
else {
    alert("Vous devez sacrifier un point vous appartenant");
}
}
function ouvertureClick(e){
    if (e.currentTarget.textContent === joueurSacrifice) {
        e.currentTarget.classList.remove("utilisé");
        if (ouverture===2){
        for (let td of document.querySelectorAll('td')){
            td.removeEventListener('click', ouvertureClick);
            td.addEventListener('click', jouerClick);
        }
        deSelectionner();
        joueurSacrifice = null;
        }
        else {
            ouverture++;
        }
        
    }
}
function est_5_point_en_zigzag(cases){
    if(cases.length !== 5) return false;

    // forme de base
    let baseShape = [
        [0,0],
        [1,1],
        [2,0],
        [3,1],
        [4,0]
    ];

    function getCoords(td){
        const tr = td.parentElement;
        const table = tr.parentElement;
        return {
            row: Array.from(table.children).indexOf(tr),
            col: Array.from(tr.children).indexOf(td)
        };
    }

    let coords = cases.map(c => {
        let p = getCoords(c);
        return [p.row, p.col];
    });

    function normalize(shape){
        let minR = Math.min(...shape.map(p=>p[0]));
        let minC = Math.min(...shape.map(p=>p[1]));
        return shape
            .map(p=>[p[0]-minR, p[1]-minC])
            .sort((a,b)=> a[0]-b[0] || a[1]-b[1]);
    }

    function rotate(shape){
        return shape.map(([r,c]) => [c, -r]);
    }

    function mirror(shape){
        return shape.map(([r,c]) => [r, -c]);
    }

    function sameShape(a,b){
        return JSON.stringify(a) === JSON.stringify(b);
    }

    let target = normalize(coords);

    let variants = [];
    let shape = baseShape;

    for(let i=0;i<4;i++){
        variants.push(normalize(shape));
        variants.push(normalize(mirror(shape)));
        shape = rotate(shape);
    }

    return variants.some(v => sameShape(v,target));
}
function est_reservation(cases){
    if(cases.length < 3) return false;

    const coords = cases.map(td => ({
        row: td.parentElement.rowIndex,
        col: td.cellIndex
    }));

    const sameRow = coords.every(c => c.row === coords[0].row);
    const sameCol = coords.every(c => c.col === coords[0].col);

    if(sameRow || sameCol){
        return cases.length;
    }

    return false;
}
function est_rase_board(cases){
    if(cases.length !== 6) return false;

    // forme de base
    let baseShape = [
        [0,0],
        [1,0],
        [2,-1],
        [2,-2],
        [1,-3],
        [0,-3]
    ];

    function getCoords(td){
        const tr = td.parentElement;
        const table = tr.parentElement;
        return {
            row: Array.from(table.children).indexOf(tr),
            col: Array.from(tr.children).indexOf(td)
        };
    }

    let coords = cases.map(c => {
        let p = getCoords(c);
        return [p.row, p.col];
    });

    function normalize(shape){
        let minR = Math.min(...shape.map(p=>p[0]));
        let minC = Math.min(...shape.map(p=>p[1]));
        return shape
            .map(p=>[p[0]-minR, p[1]-minC])
            .sort((a,b)=> a[0]-b[0] || a[1]-b[1]);
    }

    function rotate(shape){
        return shape.map(([r,c]) => [c, -r]);
    }

    function mirror(shape){
        return shape.map(([r,c]) => [r, -c]);
    }

    function sameShape(a,b){
        return JSON.stringify(a) === JSON.stringify(b);
    }

    let target = normalize(coords);

    let variants = [];
    let shape = baseShape;

    for(let i=0;i<4;i++){
        variants.push(normalize(shape));
        variants.push(normalize(mirror(shape)));
        shape = rotate(shape);
    }

    return variants.some(v => sameShape(v,target));
}
function est_troisfermés(cases) {
    if(cases.length !== 3) return false;

    // modèle de base
    let baseShape = [
        [0,0],[1,1],
        [1,-1]
    ];

    function getCoords(td){
        const tr = td.parentElement;
        const table = tr.parentElement;
        return {
            row: Array.from(table.children).indexOf(tr),
            col: Array.from(tr.children).indexOf(td)
        };
    }

    let coords = cases.map(c => {
        let p = getCoords(c);
        return [p.row, p.col];
    });

    // normalise coordonnées
    function normalize(shape){
        let minR = Math.min(...shape.map(p=>p[0]));
        let minC = Math.min(...shape.map(p=>p[1]));
        return shape
            .map(p=>[p[0]-minR, p[1]-minC])
            .sort((a,b)=> a[0]-b[0] || a[1]-b[1]);
    }

    // rotation 90°
    function rotate(shape){
        return shape.map(([r,c]) => [c, -r]);
    }

    // miroir horizontal
    function mirror(shape){
        return shape.map(([r,c]) => [r, -c]);
    }

    function sameShape(a,b){
        return JSON.stringify(a) === JSON.stringify(b);
    }

    let target = normalize(coords);

    let variants = [];
    let shape = baseShape;

    // 4 rotations
    for(let i=0;i<4;i++){
        variants.push(normalize(shape));
        variants.push(normalize(mirror(shape)));
        shape = rotate(shape);
    }

    return variants.some(v => sameShape(v,target));
}
function est_reservation_fig(cases){
    if(cases.length !== 2) return false;

    // forme de base
    let baseShape = [
        [0,0],
        [0,1]
    ];

    function getCoords(td){
        const tr = td.parentElement;
        const table = tr.parentElement;
        return {
            row: Array.from(table.children).indexOf(tr),
            col: Array.from(tr.children).indexOf(td)
        };
    }

    let coords = cases.map(c => {
        let p = getCoords(c);
        return [p.row, p.col];
    });

    function normalize(shape){
        let minR = Math.min(...shape.map(p=>p[0]));
        let minC = Math.min(...shape.map(p=>p[1]));
        return shape
            .map(p=>[p[0]-minR, p[1]-minC])
            .sort((a,b)=> a[0]-b[0] || a[1]-b[1]);
    }

    function rotate(shape){
        return shape.map(([r,c]) => [c, -r]);
    }

    function mirror(shape){
        return shape.map(([r,c]) => [r, -c]);
    }

    function sameShape(a,b){
        return JSON.stringify(a) === JSON.stringify(b);
    }

    let target = normalize(coords);

    let variants = [];
    let shape = baseShape;

    for(let i=0;i<4;i++){
        variants.push(normalize(shape));
        variants.push(normalize(mirror(shape)));
        shape = rotate(shape);
    }

    return variants.some(v => sameShape(v,target));
}
function est_destruction(cases){
    if(cases.length !== 4) return false;

    // forme de base
    let baseShape = [
        [0,0],
        [1,0],
        [-1,0],
        [0,1]
    ];

    function getCoords(td){
        const tr = td.parentElement;
        const table = tr.parentElement;
        return {
            row: Array.from(table.children).indexOf(tr),
            col: Array.from(tr.children).indexOf(td)
        };
    }

    let coords = cases.map(c => {
        let p = getCoords(c);
        return [p.row, p.col];
    });

    function normalize(shape){
        let minR = Math.min(...shape.map(p=>p[0]));
        let minC = Math.min(...shape.map(p=>p[1]));
        return shape
            .map(p=>[p[0]-minR, p[1]-minC])
            .sort((a,b)=> a[0]-b[0] || a[1]-b[1]);
    }

    function rotate(shape){
        return shape.map(([r,c]) => [c, -r]);
    }

    function mirror(shape){
        return shape.map(([r,c]) => [r, -c]);
    }

    function sameShape(a,b){
        return JSON.stringify(a) === JSON.stringify(b);
    }

    let target = normalize(coords);

    let variants = [];
    let shape = baseShape;

    for(let i=0;i<4;i++){
        variants.push(normalize(shape));
        variants.push(normalize(mirror(shape)));
        shape = rotate(shape);
    }

    return variants.some(v => sameShape(v,target));
}
function est_sacrifice_ouverture(cases){
     if(cases.length !== 2) return false;

    // forme de base
    let baseShape = [
        [0,0],
        [1,1]
    ];

    function getCoords(td){
        const tr = td.parentElement;
        const table = tr.parentElement;
        return {
            row: Array.from(table.children).indexOf(tr),
            col: Array.from(tr.children).indexOf(td)
        };
    }

    let coords = cases.map(c => {
        let p = getCoords(c);
        return [p.row, p.col];
    });

    function normalize(shape){
        let minR = Math.min(...shape.map(p=>p[0]));
        let minC = Math.min(...shape.map(p=>p[1]));
        return shape
            .map(p=>[p[0]-minR, p[1]-minC])
            .sort((a,b)=> a[0]-b[0] || a[1]-b[1]);
    }

    function rotate(shape){
        return shape.map(([r,c]) => [c, -r]);
    }

    function mirror(shape){
        return shape.map(([r,c]) => [r, -c]);
    }

    function sameShape(a,b){
        return JSON.stringify(a) === JSON.stringify(b);
    }

    let target = normalize(coords);

    let variants = [];
    let shape = baseShape;

    for(let i=0;i<4;i++){
        variants.push(normalize(shape));
        variants.push(normalize(mirror(shape)));
        shape = rotate(shape);
    }

    return variants.some(v => sameShape(v,target));
}
function est_victoire(joueur){

    const table = document.querySelector("#grille table");
    const lignes = table.rows.length;
    const colonnes = table.rows[0].cells.length;

    for(let r = 0; r <= lignes-4; r++){
        for(let c = 0; c <= colonnes-4; c++){

            let victoire = true;

            for(let i = 0; i < 4; i++){
                for(let j = 0; j < 4; j++){

                    // uniquement le bord du carré
                    if(i === 0 || i === 3 || j === 0 || j === 3){

                        let cell = table.rows[r+i].cells[c+j];

                        if(cell.textContent !== joueur){
                            victoire = false;
                            break;
                        }

                    }

                }
                if(!victoire) break;
            }

            if(victoire){
                return true;
            }

        }
    }

    return false;
}    
