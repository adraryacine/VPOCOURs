import { useState } from "react";

/* ── tiny design tokens ── */
const T = {
  navy:"#0d2137", blue:"#1a5276", sky:"#2980b9", teal:"#117a65",
  green:"#1e8449", amber:"#b7950b", purple:"#6c3483", red:"#922b21",
  light:"#f4f6f8", white:"#ffffff",
};

/* ── reusable atoms ── */
const Badge = ({c="#eaf4fb",b="#2980b9",children})=>(
  <span style={{background:c,border:`1px solid ${b}`,color:b,
    borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:700}}>{children}</span>
);

const Formula = ({children})=>(
  <div style={{background:"linear-gradient(135deg,#0d2137,#1a3a5c)",
    color:"#c8e6ff",padding:"10px 16px",borderRadius:8,fontFamily:"monospace",
    fontSize:13.5,margin:"8px 0",border:"1px solid #2a6496",lineHeight:1.7}}>
    {children}
  </div>
);

const Info = ({type="info",children})=>{
  const s={info:{bg:"#d6eaf8",bord:"#3498db",ic:"💡"},
    warn:{bg:"#fef9e7",bord:"#f39c12",ic:"⚠️"},
    ok:{bg:"#eafaf1",bord:"#27ae60",ic:"✅"},
    err:{bg:"#fdf2f8",bord:"#e74c3c",ic:"🚨"}};
  const c=s[type];
  return <div style={{background:c.bg,borderLeft:`4px solid ${c.bord}`,
    padding:"10px 14px",margin:"8px 0",borderRadius:"0 6px 6px 0",fontSize:13.5,lineHeight:1.6}}>
    {c.ic} {children}
  </div>;
};

const Card = ({title,color="#eaf4fb",accent="#1a5276",children})=>(
  <div style={{background:color,border:`1px solid ${accent}33`,
    borderLeft:`4px solid ${accent}`,borderRadius:"0 8px 8px 0",
    padding:"14px 18px",margin:"10px 0"}}>
    {title&&<div style={{fontWeight:700,color:accent,fontSize:12,
      textTransform:"uppercase",letterSpacing:.6,marginBottom:8}}>{title}</div>}
    {children}
  </div>
);

const Mat = ({data,label,highlight=[]})=>(
  <div style={{display:"inline-block",margin:"6px 10px 6px 0",textAlign:"center",verticalAlign:"top"}}>
    {label&&<div style={{fontSize:11,color:"#555",marginBottom:3}}>{label}</div>}
    <div style={{border:"2px solid #1a5276",borderRadius:4,padding:"4px 8px",display:"inline-block"}}>
      <table style={{borderCollapse:"collapse",fontFamily:"monospace",fontSize:13}}>
        <tbody>{data.map((row,i)=>(
          <tr key={i}>{row.map((v,j)=>(
            <td key={j} style={{padding:"2px 7px",textAlign:"center",
              color: highlight.includes(`${i},${j}`) ? "#e74c3c" : (v>11?"#922b21":v>5?"#1a5276":"#117a65"),
              fontWeight: highlight.includes(`${i},${j}`) ? 700 : 400
            }}>{v}</td>
          ))}</tr>
        ))}</tbody>
      </table>
    </div>
  </div>
);

const Step = ({n,children})=>(
  <div style={{display:"flex",gap:10,margin:"6px 0",alignItems:"flex-start"}}>
    <div style={{minWidth:24,height:24,borderRadius:"50%",
      background:"linear-gradient(135deg,#1a5276,#2980b9)",color:"#fff",
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:11,fontWeight:700,flexShrink:0,marginTop:2}}>{n}</div>
    <div style={{fontSize:13.5,lineHeight:1.65,paddingTop:2}}>{children}</div>
  </div>
);

const Fold = ({title,children,open:def=false,accent=T.blue})=>{
  const [o,setO]=useState(def);
  return <div style={{margin:"8px 0",border:`1px solid ${accent}25`,borderRadius:8,overflow:"hidden"}}>
    <div onClick={()=>setO(!o)} style={{padding:"11px 15px",
      background:o?`${accent}12`:"#f8f9fa",cursor:"pointer",
      display:"flex",justifyContent:"space-between",alignItems:"center",
      fontWeight:600,fontSize:13.5,color:accent,userSelect:"none"}}>
      <span>{title}</span>
      <span style={{transition:"transform .2s",transform:o?"rotate(180deg)":"none",fontSize:16}}>▾</span>
    </div>
    {o&&<div style={{padding:"16px 18px",background:"#fff",borderTop:`1px solid ${accent}20`}}>
      {children}
    </div>}
  </div>;
};

const THead = ({cols,bg=T.blue})=>(
  <thead><tr>{cols.map((c,i)=>(
    <th key={i} style={{padding:"7px 11px",background:bg,color:"#fff",fontSize:12,textAlign:"center",fontWeight:600}}>{c}</th>
  ))}</tr></thead>
);
const TRow = ({vals,bg="#fff"})=>(
  <tr style={{background:bg}}>{vals.map((v,i)=>(
    <td key={i} style={{padding:"6px 11px",textAlign:"center",fontSize:13,borderBottom:"1px solid #eee"}}>{v}</td>
  ))}</tr>
);

/* ══════════════════════════════════════════════
   COURS
══════════════════════════════════════════════ */
function Cours(){
  return <div>
    <div style={{background:"linear-gradient(135deg,#0d2137,#1a5276)",color:"#fff",
      padding:20,borderRadius:12,marginBottom:20}}>
      <h2 style={{margin:0,fontSize:20}}>📚 Résumé Structuré des 5 Chapitres</h2>
      <p style={{margin:"6px 0 0",opacity:.8,fontSize:13}}>M1 IA – Vision par Ordinateur – Mme Boukerram</p>
    </div>

    {/* CHAP 1 */}
    <Fold title="📷 Chapitre 1 – Formation et Acquisition d'Images" open={true} accent={T.blue}>
      <Card title="Taille d'une image" color="#eaf4fb" accent={T.blue}>
        <Formula>Taille (bits) = Largeur × Hauteur × Profondeur_bits</Formula>
        <Formula>Taille (octets) = Largeur × Hauteur × (bits/8)</Formula>
        <p style={{fontSize:13,marginTop:6}}>📌 <b>Exemples :</b></p>
        <ul style={{fontSize:13,paddingLeft:20,margin:"4px 0"}}>
          <li>512×512 à 8 bits = 262 144 octets = 256 Ko</li>
          <li>512×512 RGB (24 bits) = 786 432 octets ≈ 0.75 Mo</li>
        </ul>
      </Card>

      <Card title="Résolution / DPI" color="#eafaf1" accent={T.teal}>
        <Formula>Pixels = Taille_cm / 2.54 × DPI</Formula>
        <Info type="info">1 pouce = 2.54 cm. 300 dpi = haute qualité ; 150 dpi = qualité réduite (4× moins de pixels).</Info>
        <p style={{fontSize:13}}><b>Taille d'un pixel CCD :</b></p>
        <Formula>pixel_x = Largeur_capteur / n_colonnes   (en µm)</Formula>
      </Card>

      <Card title="Modèle sténopé (Pinhole)" color="#fef9e7" accent={T.amber}>
        <Formula>h = f × H / Z   (hauteur image = focale × hauteur objet / distance)</Formula>
        <Formula>x = f·X/Z,   y = f·Y/Z   (projection 3D→2D)</Formula>
        <Info type="info">🔍 <b>Intuition :</b> C'est la règle de trois de la perspective. L'objet paraît 2× plus petit si on le recule 2× plus loin.</Info>
        <p style={{fontSize:13,marginTop:8}}><b>Exemples :</b> H=15m, Z=30m, f=50mm → h = 50×15000/30000 = 25 mm</p>
      </Card>

      <Card title="Espaces colorimétriques" color="#fdf2f8" accent={T.purple}>
        <Formula>Y = 0.299R + 0.587G + 0.114B   (luminance = niveau de gris)</Formula>
        <Formula>Cb = -0.169R - 0.331G + 0.500B + 128</Formula>
        <Formula>Cr = 0.500R - 0.419G - 0.081B + 128</Formula>
        <Info type="info">YCbCr sépare luminosité (Y) et couleur (Cb,Cr) → utile pour JPEG. Cb&gt;128 = dominante bleue.</Info>
        <p style={{fontSize:13,marginTop:6}}><b>Propriétés image :</b></p>
        <Formula>Brillance (μ) = (1/N) × Σ I(x,y)   [moyenne des pixels]</Formula>
        <Formula>Contraste (Michelson) = (Imax - Imin) / (Imax + Imin)</Formula>
      </Card>
    </Fold>

    {/* CHAP 2 */}
    <Fold title="🎨 Chapitre 2 – Prétraitement : Histogramme & Filtres" accent={T.teal}>
      <Card title="Histogramme" color="#e8f8f5" accent={T.teal}>
        <p style={{fontSize:13,margin:"0 0 6px"}}>H(k) = nombre de pixels avec valeur k</p>
        <Formula>Histogramme cumulé : HC(k) = Σ(i=0..k) H(i)</Formula>
        <Formula>Dynamique = [Imin, Imax]   |   Étendue = Imax − Imin</Formula>
      </Card>

      <Card title="Recadrage dynamique (étirement linéaire)" color="#fef9e7" accent={T.amber}>
        <Formula>I'(x,y) = (I(x,y) − Imin) × (Nmax − Nmin) / (Imax − Imin)</Formula>
        <p style={{fontSize:13}}>Pour 4 bits (Nmax=15) : I'= (I−Imin)×15/(Imax−Imin)</p>
        <Info type="ok">Comme "niveaux" dans Photoshop : on tire le noir vers 0 et le blanc vers 15.</Info>
      </Card>

      <Card title="Convolution (filtrage spatial)" color="#eaf4fb" accent={T.blue}>
        <Formula>G(x,y) = Σ Σ I(x+i, y+j) × H(i,j)   [somme pondérée du voisinage]</Formula>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",margin:"10px 0"}}>
          <Mat data={[[1,1,1],[1,2,1],[1,1,1]]} label="H1×1/10 (Moyenneur pondéré)" />
          <Mat data={[[0,-1,0],[-1,5,-1],[0,-1,0]]} label="H2 (Rehausseur de contours)" />
          <Mat data={[[1,2,1],[2,4,2],[1,2,1]]} label="H3×1/16 (Gaussien lissant)" />
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",margin:"8px 0"}}>
          <Mat data={[[-1,0,1],[-1,0,1],[-1,0,1]]} label="Prewitt Gx" />
          <Mat data={[[-1,-1,-1],[0,0,0],[1,1,1]]} label="Prewitt Gy" />
          <Mat data={[[-1,0,1],[-2,0,2],[-1,0,1]]} label="Sobel Gx" />
          <Mat data={[[-1,-2,-1],[0,0,0],[1,2,1]]} label="Sobel Gy" />
        </div>
        <Formula>|G| = |Gx| + |Gy|  (L1, rapide)  ou  √(Gx²+Gy²)  (L2, précis)</Formula>
      </Card>

      <Card title="Filtre médian vs Filtre moyen" color="#fdf2f8" accent={T.purple}>
        <table style={{borderCollapse:"collapse",fontSize:13,width:"100%"}}>
          <THead cols={["Critère","Filtre moyen","Filtre médian"]} />
          <tbody>
            <TRow vals={["Type","Linéaire","Non-linéaire"]} bg="#fff" />
            <TRow vals={["Bruit gaussien","✅ Bon","Acceptable"]} bg="#f9f9f9" />
            <TRow vals={["Bruit impulsionnel (sel & poivre)","⚠️ Dilue le bruit","✅ Excellent"]} bg="#fff" />
            <TRow vals={["Préserve les contours","Non (flou)","Oui"]} bg="#f9f9f9" />
          </tbody>
        </table>
        <Info type="warn">Bords de l'image : utiliser zero-padding (compléter avec des 0) ou miroir.</Info>
      </Card>
    </Fold>

    {/* CHAP 3 */}
    <Fold title="✂️ Chapitre 3 – Segmentation" accent={T.amber}>
      <Card title="Seuillage adaptatif (Ridler-Calvard)" color="#fef9e7" accent={T.amber}>
        <Step n="1">T₀ = moyenne(I)</Step>
        <Step n="2">G1 = {"{pixels > T}"},  G2 = {"{pixels ≤ T}"}</Step>
        <Step n="3">Tnew = (μ₁ + μ₂) / 2  où μ₁, μ₂ sont les moyennes de G1, G2</Step>
        <Step n="4">Si |Tnew − T| &lt; 0.5 → STOP, sinon T = Tnew → retour étape 2</Step>
        <Info type="info">Avantage : automatique, pas besoin de deviner le seuil !</Info>
      </Card>

      <Card title="Division-Fusion (Split & Merge)" color="#e8f8f5" accent={T.teal}>
        <Step n="1"><b>Division :</b> Si variance(région) ≥ seuil → diviser en 4 (quadtree)</Step>
        <Step n="2"><b>Fusion :</b> Si variance(R1∪R2) &lt; seuil et R1,R2 adjacentes → fusionner</Step>
        <Formula>Variance = (1/N) × Σ(xi − μ)²</Formula>
        <Info type="warn">Cas extrême : si un pixel isolé a variance=0, il sera fusionné avec son voisin si la variance jointe reste &lt; seuil.</Info>
      </Card>

      <Card title="Détection de contours" color="#fdf2f8" accent={T.purple}>
        <p style={{fontSize:13,fontWeight:600}}>Pixel appartient à un contour si |G| &gt; T</p>
        <Info type="info">Sobel &gt; Prewitt : il pondère davantage les pixels proches du centre → moins sensible au bruit.</Info>
      </Card>
    </Fold>

    {/* CHAP 4 */}
    <Fold title="🔍 Chapitre 4 – Extraction de Caractéristiques" accent={T.purple}>
      <Card title="Détecteur de Harris" color="#f4ecf7" accent={T.purple}>
        <Step n="1">Calculer Ix, Iy avec Sobel</Step>
        <Step n="2">Tenseur de structure sur fenêtre W :</Step>
        <Formula>M = [[ΣIx², ΣIxIy], [ΣIxIy, ΣIy²]]</Formula>
        <Step n="3">Réponse : R = det(M) − k·trace(M)²,  k ≈ 0.04</Step>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"8px 0"}}>
          <div style={{background:"#d5f5e3",padding:"8px 14px",borderRadius:6,fontSize:13}}>R ≫ 0 → <b>COIN</b></div>
          <div style={{background:"#fdebd0",padding:"8px 14px",borderRadius:6,fontSize:13}}>R &lt; 0 → <b>BORD</b></div>
          <div style={{background:"#eaecee",padding:"8px 14px",borderRadius:6,fontSize:13}}>|R| ≈ 0 → <b>PLAT</b></div>
        </div>
      </Card>

      <Card title="Moravec" color="#eaf4fb" accent={T.blue}>
        <Formula>E(dx,dy) = Σ(x,y)∈W [I(x+dx,y+dy) − I(x,y)]²</Formula>
        <Formula>Réponse = min(E) dans les 4 directions (±1,0), (0,±1)</Formula>
        <p style={{fontSize:13}}>Si min(E) &gt; seuil → COIN</p>
      </Card>

      <Card title="Transformation de Hough – Droites" color="#fef9e7" accent={T.amber}>
        <Formula>ρ = x·cosθ + y·sinθ</Formula>
        <Step n="1">Pour chaque pixel contour, calculer ρ pour θ ∈ {"{0°,45°,90°,135°}"}</Step>
        <Step n="2">Voter dans l'accumulateur H[θ, ρ]</Step>
        <Step n="3">Maxima de H → droites détectées</Step>
        <Info type="info">Analogie : chaque pixel "vote" pour toutes les droites qui le traversent. Les vraies droites reçoivent beaucoup de votes.</Info>
      </Card>

      <Card title="Hough Cercles" color="#eafaf1" accent={T.teal}>
        <Formula>(xk−a)²+(yk−b)²=r²</Formula>
        <Formula>a=xk±r·cosθ,  b=yk±r·sinθ  pour θ∈{"{0°,90°,180°,270°}"}</Formula>
        <p style={{fontSize:13}}>Le maximum de l'accumulateur A[a,b] donne le centre du cercle.</p>
      </Card>

      <Card title="Amincissement – Zhang-Suen" color="#fdf2f8" accent={T.purple}>
        <p style={{fontSize:13,marginBottom:6}}>But : squelettiser une forme (épaisseur 1 pixel)</p>
        <Formula>N(p) = somme des 8 voisins non nuls</Formula>
        <Formula>S(p) = nb de transitions 0→1 dans p2,p3,...,p9 (cyclique)</Formula>
        <p style={{fontSize:13,fontWeight:600,margin:"8px 0 4px"}}>Sous-itération 1 – supprimer p si (TOUTES) :</p>
        <ul style={{fontSize:13,paddingLeft:18}}>
          <li>C1 : 2 ≤ N(p) ≤ 6</li>
          <li>C2 : S(p) = 1</li>
          <li>C3 : p2·p4·p6 = 0</li>
          <li>C4 : p4·p6·p8 = 0</li>
        </ul>
        <p style={{fontSize:13,fontWeight:600,margin:"8px 0 4px"}}>Sous-itération 2 – remplacer C3,C4 par :</p>
        <ul style={{fontSize:13,paddingLeft:18}}>
          <li>C3' : p2·p4·p8 = 0</li>
          <li>C4' : p2·p6·p8 = 0</li>
        </ul>
        <Info type="warn">C1 protège les extrémités (N=1 → échoue). C2 protège la connectivité (évite de couper un objet en deux).</Info>
        <div style={{background:"#f4ecf7",padding:10,borderRadius:6,fontSize:12,marginTop:8}}>
          Voisinage noté : p9 p2 p3 / p8 p p4 / p7 p6 p5 (sens des aiguilles d'une montre depuis N)
        </div>
      </Card>
    </Fold>

    {/* CHAP 5 */}
    <Fold title="📷 Chapitre 5 – Calibrage des Caméras" accent={T.navy}>
      <Card title="Paramètres intrinsèques" color="#eaf4fb" accent={T.blue}>
        <Formula>u₀ = largeur_capteur / 2,   v₀ = hauteur_capteur / 2</Formula>
        <Formula>αu = f / ku   (pixels/mm horizontal),   αv = f / kv</Formula>
        <p style={{fontSize:13,margin:"6px 0 4px",fontWeight:600}}>Matrice K :</p>
        <Formula>K = [[αu, 0, u₀], [0, αv, v₀], [0, 0, 1]]</Formula>
        <Info type="info">k_u, k_v = taille physique d'un pixel en mm. Pour CCD 4/3 diag=16mm : W=12.8mm, H=9.6mm.</Info>
      </Card>

      <Card title="Modèle de projection complet" color="#fef9e7" accent={T.amber}>
        <Formula>P_image = K × [R | t] × P_monde   (3×4 matrice)</Formula>
        <p style={{fontSize:13,marginBottom:4}}><b>R</b> = rotation (3×3),  <b>t</b> = translation (3×1)</p>
        <Formula>u = αu · (X/Z) + u₀,   v = αv · (Y/Z) + v₀</Formula>
      </Card>

      <Card title="Taille de pixel CCD (format 4/3)" color="#eafaf1" accent={T.teal}>
        <Formula>W = diag × 4/5 = 12.8mm,   H = diag × 3/5 = 9.6mm</Formula>
        <Formula>ku = W/nx,   kv = H/ny   (en mm/pixel)</Formula>
      </Card>
    </Fold>
  </div>;
}

/* ══════════════════════════════════════════════
   TD1
══════════════════════════════════════════════ */
function TD1(){
  return <div>
    <div style={{background:"linear-gradient(135deg,#1a5276,#2980b9)",color:"#fff",
      padding:18,borderRadius:12,marginBottom:18}}>
      <h2 style={{margin:0,fontSize:18}}>🖼️ TD1 – Formation et Acquisition d'Images</h2>
    </div>

    <Fold title="Exercice 1 – Taille des images" open={true} accent={T.blue}>
      <Card title="Image niveaux de gris 512×512" color="#eaf4fb">
        <Step n="1"><b>8 bits/pixel :</b> 512 × 512 × 1 = 262 144 octets = 256 Ko</Step>
        <Step n="2"><b>16 bits/pixel :</b> 512 × 512 × 2 = 524 288 octets = 512 Ko</Step>
        <Step n="3"><b>RGB 24 bits (8 bits/canal × 3) :</b> 512 × 512 × 3 = 786 432 octets</Step>
        <Step n="4"><b>En Mo :</b> 786 432 / (1024×1024) ≈ 0.75 Mo</Step>
      </Card>
    </Fold>

    <Fold title="Exercice 2 – Résolution et Dimensions" accent={T.blue}>
      <Card title="a) 10cm×15cm à 300 dpi" color="#eaf4fb">
        <Formula>Largeur = (10 / 2.54) × 300 = 3.937 × 300 ≈ 1181 pixels</Formula>
        <Formula>Hauteur = (15 / 2.54) × 300 = 5.906 × 300 ≈ 1772 pixels</Formula>
      </Card>
      <Card title="b) 150 dpi – impact qualité" color="#fef9e7">
        <Formula>1181/2 ≈ 591 pixels × 1772/2 ≈ 886 pixels</Formula>
        <Info type="warn">Diviser la résolution par 2 → 4× moins de pixels → image 4× moins détaillée.</Info>
      </Card>
      <Card title="c) Impression 2048×1536 sur 20cm à 200 dpi" color="#eafaf1">
        <Formula>Largeur imprimée = 2048 / 200 pouces = 10.24 pouces = 26.01 cm</Formula>
        <Formula>Rapport = 20 cm / 26.01 cm → hauteur = 1536 × (20/26.01) ≈ 1181 pixels imprimés</Formula>
        <Formula>Hauteur papier = 1536 / 200 × 2.54 = 19.51 cm ≈ 19.5 cm</Formula>
      </Card>
      <Card title="d) CCD 1920×1080, capteur 6.4mm×3.6mm" color="#fdf2f8">
        <Formula>Taille pixel_x = 6.4 mm / 1920 = 0.00333 mm = 3.33 µm</Formula>
        <Formula>Taille pixel_y = 3.6 mm / 1080 = 0.00333 mm = 3.33 µm → pixels carrés</Formula>
        <Formula>Densité = 1920 / 6.4 = 300 pixels/mm (horizontal)</Formula>
      </Card>
    </Fold>

    <Fold title="Exercice 3 – Modèle sténopé (f = 50mm)" accent={T.blue}>
      <Card title="H=15m, Z=30m" color="#eaf4fb">
        <Formula>h = f × H/Z = 50 × 15000/30000 = 25 mm</Formula>
      </Card>
      <Card title="h_souhaitée = 25mm – trouver Z'" color="#eafaf1">
        <Formula>Z' = f × H / h = 50 × 15000 / 25 = 30 000 mm = 30 m</Formula>
        <Info type="info">Même distance ! L'image fait déjà 25mm à Z=30m (résultat cohérent).</Info>
      </Card>
      <Card title="Point P(6,9,30)m → coordonnées image" color="#fef9e7">
        <Formula>x = f × X/Z = 50 × 6000/30000 = 10 mm</Formula>
        <Formula>y = f × Y/Z = 50 × 9000/30000 = 15 mm</Formula>
      </Card>
    </Fold>

    <Fold title="Exercice 4 – Espace YCbCr (R=180, G=120, B=60)" accent={T.blue}>
      <Card color="#eaf4fb">
        <Formula>Y = 0.299×180 + 0.587×120 + 0.114×60 = 53.82 + 70.44 + 6.84 = 131.1</Formula>
        <Formula>Cb = -0.169×180 - 0.331×120 + 0.500×60 + 128 = -30.42 - 39.72 + 30 + 128 = 87.86</Formula>
        <Formula>Cr = 0.500×180 - 0.419×120 - 0.081×60 + 128 = 90 - 50.28 - 4.86 + 128 = 162.86</Formula>
        <Info type="ok">Y=131 sur 255 → pixel clair (au-dessus de la moyenne). Cb=88 &lt; 128 → composante bleue faible. Cr=163 &gt; 128 → dominante rouge/orangée.</Info>
        <Formula>Niveau de gris = Y = 131 (ou (180+120+60)/3 = 120 par moyenne simple)</Formula>
      </Card>
    </Fold>

    <Fold title="Exercice 5 – Brillance et Contraste (matrice 4×4)" accent={T.blue}>
      <Card color="#eaf4fb">
        <Formula>Σ pixels = 50+60+70+80+55+65+75+85+45+55+65+75+40+50+60+70 = 1000</Formula>
        <Formula>Brillance = 1000 / 16 = 62.5</Formula>
        <Formula>Imax = 85,  Imin = 40</Formula>
        <Formula>Contraste = (85−40)/(85+40) = 45/125 = 0.36</Formula>
        <Info type="info">Brillance = 62.5 / 255 ≈ 25% → image plutôt sombre. Contraste de 0.36 = modéré.</Info>
      </Card>
    </Fold>

    <Fold title="Exercice 6 – Histogrammes" accent={T.blue}>
      <Card color="#eaf4fb">
        <p style={{fontSize:13}}><b>Meilleur contraste :</b> Image B (répartie 0–255) car l'étendue couvre toute la plage dynamique.</p>
        <p style={{fontSize:13,marginTop:8}}><b>RGB → 4 histogrammes :</b> 1 par canal (R, G, B) + 1 global de luminance = <b>4</b> (ou 3 selon convention).</p>
        <p style={{fontSize:13,marginTop:8}}><b>Dominante colorimétrique :</b> Rouge haute + Vert moyen + Bleu bas → image à dominante <b>orangée-chaude</b> (coucher de soleil, ton chaud).</p>
      </Card>
    </Fold>
  </div>;
}

/* ══════════════════════════════════════════════
   TD2
══════════════════════════════════════════════ */
function TD2(){
  const IMG=[
    [13,13,12,12,11,11,11,11],
    [13,12,12,12,11,11,11,10],
    [12,12, 8, 7, 6, 5,10,10],
    [12,12, 7, 6, 5, 4,10,10],
    [12,11, 6, 5, 4, 3,10, 9],
    [11,11, 5, 4, 3, 2, 9, 9],
    [11,11,10,10,10, 9, 9, 9],
    [11,10,10,10, 9, 9, 9, 8],
  ];
  const hist={2:1,3:2,4:3,5:4,6:3,7:2,8:2,9:9,10:12,11:13,12:10,13:3};
  const maxH=Math.max(...Object.values(hist));
  let cum=0;
  const hc=Object.values(hist).map(v=>{cum+=v;return cum;});

  return <div>
    <div style={{background:"linear-gradient(135deg,#0d5928,#1e8449)",color:"#fff",
      padding:18,borderRadius:12,marginBottom:18}}>
      <h2 style={{margin:0,fontSize:18}}>🧪 TD2 – Prétraitement (Image 8×8, 4 bits)</h2>
    </div>

    <Card title="Image I de référence" color="#e8f8f5" accent={T.teal}>
      <Mat data={IMG} label="Image I (lignes 0–7, colonnes 0–7)" />
    </Card>

    <Fold title="Exercice 1 – Histogramme, Dynamique, Luminance, Contraste, Recadrage" open={true} accent={T.teal}>

      <Fold title="Q1 – Taille" accent={T.green}>
        <Formula>Taille = 8 × 8 × 4 bits = 256 bits = 32 octets</Formula>
      </Fold>

      <Fold title="Q2 – Histogramme H(k)" accent={T.green}>
        <p style={{fontSize:13,marginBottom:8}}>On parcourt l'image et on compte chaque valeur :</p>
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:13,minWidth:500}}>
            <THead cols={["k","2","3","4","5","6","7","8","9","10","11","12","13"]} bg={T.green} />
            <tbody>
              <TRow vals={["H(k)","1","2","3","4","3","2","2","9","12","13","10","3"]} bg="#e8f8f5" />
            </tbody>
          </table>
        </div>
        <div style={{margin:"14px 0 4px",height:90,display:"flex",alignItems:"flex-end",gap:3,padding:"0 4px"}}>
          {Object.entries(hist).map(([k,v])=>(
            <div key={k} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center"}}>
              <div style={{width:"100%",background:"linear-gradient(to top,#1e8449,#52be80)",
                height:`${(v/maxH)*74}px`,borderRadius:"2px 2px 0 0"}} />
              <div style={{fontSize:10,color:"#555",marginTop:2}}>{k}</div>
            </div>
          ))}
        </div>
        <Info type="ok">Vérif : Σ H(k) = 1+2+3+4+3+2+2+9+12+13+10+3 = <b>64</b> ✓ (8×8)</Info>
      </Fold>

      <Fold title="Q3 – Histogramme cumulé HC(k)" accent={T.green}>
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:13,minWidth:500}}>
            <THead cols={["k","2","3","4","5","6","7","8","9","10","11","12","13"]} bg={T.green} />
            <tbody><TRow vals={["HC(k)",...hc]} bg="#e8f8f5" /></tbody>
          </table>
        </div>
        <Info type="info">HC(13) = 64 = N total ✓. L'histogramme cumulé est une fonction croissante de 0 à N.</Info>
      </Fold>

      <Fold title="Q4 – Dynamique" accent={T.green}>
        <Formula>Imin = 2,   Imax = 13,   Dynamique = [2, 13],   Étendue = 11</Formula>
        <Info type="warn">Il y a 4 niveaux inutilisés en bas (0,1) et 2 en haut (14,15). L'image n'utilise pas toute la plage.</Info>
      </Fold>

      <Fold title="Q5 – Luminance et Contraste" accent={T.green}>
        <Formula>Somme = 2×1 + 3×2 + 4×3 + 5×4 + 6×3 + 7×2 + 8×2 + 9×9 + 10×12 + 11×13 + 12×10 + 13×3</Formula>
        <Formula>= 2 + 6 + 12 + 20 + 18 + 14 + 16 + 81 + 120 + 143 + 120 + 39 = 591</Formula>
        <Formula>Luminance = 591 / 64 ≈ 9.23 (sur 15)</Formula>
        <Formula>Contraste = (13 − 2) / (13 + 2) = 11/15 ≈ 0.733</Formula>
        <Info type="ok">L ≈ 9.23/15 = 62% de la plage max → image assez lumineuse. C ≈ 0.73 → bon contraste.</Info>
      </Fold>

      <Fold title="Q6 – Recadrage dynamique" accent={T.green}>
        <Formula>I'(x,y) = (I(x,y) − 2) × 15 / 11 ≈ (I(x,y) − 2) × 1.364</Formula>
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:13}}>
            <THead cols={["I original","2","3","4","5","6","7","8","9","10","11","12","13"]} bg={T.green} />
            <tbody>
              <TRow vals={["I'",0,1,2,4,5,7,8,10,11,12,14,15]} bg="#e8f8f5" />
            </tbody>
          </table>
        </div>
        <Info type="ok">Après recadrage : 2→0, 13→15. Toute la plage [0,15] est utilisée → contraste maximal !</Info>
      </Fold>
    </Fold>

    <Fold title="Exercice 2 – Filtres H1, H2, H3" accent={T.teal}>

      <Fold title="Q1 – H2 en (1,1), (3,3), (5,5), (2,5)" open={true} accent={T.green}>
        <Card title="Rappel H2 – rehausseur de contours" color="#e8f8f5">
          <Mat data={[[0,-1,0],[-1,5,-1],[0,-1,0]]} label="H2" />
          <p style={{fontSize:13}}>H2 amplifie le pixel central (×5) et soustrait ses 4 voisins directs → rehausse les discontinuités.</p>
        </Card>

        {[
          {pt:"(1,1)",v:[[13,13,12],[13,12,12],[12,12,8]],
           calc:"-13 + 5×12 − 13 − 12 − 12",res:10},
          {pt:"(3,3)",v:[[8,7,6],[7,6,5],[6,5,4]],
           calc:"-7 + 5×6 − 7 − 5 − 5",res:6},
          {pt:"(5,5)",v:[[4,3,10],[3,2,9],[10,9,9]],
           calc:"-3 + 5×2 − 3 − 9 − 9",res:-14},
          {pt:"(2,5)",v:[[11,11,11],[6,5,10],[5,4,10]],
           calc:"-11 + 5×5 − 6 − 10 − 4",res:-6},
        ].map(({pt,v,calc,res})=>(
          <Card key={pt} title={`Pixel ${pt}`} color="#fafafa" accent={T.teal}>
            <Mat data={v} label={`Voisinage de ${pt}`} />
            <Formula>G = {calc} = {res}</Formula>
            {res<0&&<Info type="warn">Valeur négative → souvent saturée à 0 en pratique.</Info>}
          </Card>
        ))}
      </Fold>

      <Fold title="Q2 – H1 et Médian en (1,3)" accent={T.green}>
        <Card color="#e8f8f5">
          <Mat data={[[12,12,11],[12,12,11],[8,7,6]]} label="Voisinage de (1,3)" />
          <p style={{fontSize:13,fontWeight:600,marginTop:8}}>H1 = moyenneur pondéré (×1/10) :</p>
          <Formula>G = (1/10)×(1×12+1×12+1×11+1×12+2×12+1×11+1×8+1×7+1×6)</Formula>
          <Formula>G = (1/10)×(12+12+11+12+24+11+8+7+6) = 103/10 = 10.3</Formula>
          <p style={{fontSize:13,fontWeight:600,marginTop:10}}>Filtre médian 3×3 :</p>
          <Formula>Valeurs : 12, 12, 11, 12, 12, 11, 8, 7, 6</Formula>
          <Formula>Triées : 6, 7, 8, 11, 11, 12, 12, 12, 12</Formula>
          <Formula>Médiane = 5ème valeur = 11</Formula>
        </Card>
      </Fold>

      <Fold title="Q3 – H3 avec zero-padding en (4,0) et (7,4)" accent={T.green}>
        <Card title="H3 en (4,0) – bord gauche → colonne -1 = 0" color="#e8f8f5">
          <Mat data={[[0,12,12],[0,12,11],[0,11,11]]} label="Voisinage (col -1 = 0)" />
          <Formula>G = (1/16)×(1×0+2×12+1×12 + 2×0+4×12+2×11 + 1×0+2×11+1×11)</Formula>
          <Formula>G = (1/16)×(0+24+12+0+48+22+0+22+11) = 139/16 ≈ 8.69</Formula>
        </Card>
        <Card title="H3 en (7,4) – bord bas → ligne 8 = 0" color="#fef9e7">
          <Mat data={[[10,10,9],[10,9,9],[0,0,0]]} label="Voisinage (ligne 8 = 0)" />
          <Formula>G = (1/16)×(1×10+2×10+1×9 + 2×10+4×9+2×9 + 0+0+0)</Formula>
          <Formula>G = (1/16)×(10+20+9+20+36+18+0) = 113/16 ≈ 7.06</Formula>
        </Card>
      </Fold>
    </Fold>

    <Fold title="Exercice 3 – Bruit impulsionnel (image 10×10)" accent={T.teal}>
      <Card title="Pixels bruités (sur image originale)" color="#fef9e7" accent={T.amber}>
        <div style={{display:"flex",gap:20,flexWrap:"wrap",fontSize:13}}>
          <div><b style={{color:T.red}}>Mis à 0 (bruit noir) :</b>
            <ul style={{paddingLeft:18,margin:"4px 0"}}>
              <li>I(1,1) : 4 → 0</li><li>I(6,3) : 14 → 0</li>
              <li>I(4,4) : 8 → 0</li><li>I(8,4) : 1 → 0</li>
            </ul>
          </div>
          <div><b style={{color:T.teal}}>Mis à 15 (bruit blanc) :</b>
            <ul style={{paddingLeft:18,margin:"4px 0"}}>
              <li>I(1,5) : 1 → 15</li><li>I(3,6) : 14 → 15</li>
            </ul>
          </div>
          <div><b>Non bruités :</b>
            <ul style={{paddingLeft:18,margin:"4px 0"}}>
              <li>I(1,8) = 4</li><li>I(8,8) = 4</li>
            </ul>
          </div>
        </div>
      </Card>

      <div style={{overflowX:"auto"}}>
        <table style={{borderCollapse:"collapse",fontSize:12.5,minWidth:700}}>
          <THead cols={["Pixel","Voisinage","Somme→Moyenne","Triés→Médiane","Résultat moyen","Résultat médian"]} bg={T.teal} />
          <tbody>
            {[
              {p:"I(1,1)",vals:"6,5,4,5,0,3,4,3,2",som:"32/9≈3.6",tri:"0,2,3,3,4,4,5,5,6",med:4},
              {p:"I(6,3)",vals:"14,12,8,1,0,12,2,1,14",som:"64/9≈7.1",tri:"0,1,1,2,8,12,12,14,14",med:8},
              {p:"I(4,4)",vals:"14,12,12,12,0,8,12,8,8",som:"86/9≈9.6",tri:"0,8,8,8,12,12,12,12,14",med:12},
              {p:"I(8,4)",vals:"1,14,14,2,0,1,3,2,2",som:"39/9≈4.3",tri:"0,1,1,2,2,2,3,14,14",med:2},
              {p:"I(1,5)",vals:"2,2,3,1,15,2,14,14,1",som:"54/9=6",tri:"1,1,2,2,2,3,14,14,15",med:2},
              {p:"I(3,6)",vals:"14,1,2,12,15,1,8,12,14",som:"79/9≈8.8",tri:"1,1,2,8,12,12,14,14,15",med:12},
              {p:"I(1,8)",vals:"4,5,6,3,4,5,2,3,4",som:"36/9=4",tri:"2,3,3,4,4,4,5,5,6",med:4},
              {p:"I(8,8)",vals:"2,3,4,3,4,5,4,5,6",som:"36/9=4",tri:"2,3,3,4,4,4,5,5,6",med:4},
            ].map(({p,vals,som,tri,med},i)=>(
              <TRow key={p} vals={[p,vals,som,tri,<span style={{color:T.amber,fontWeight:600}}>{som.split("≈")[0].split("/")[0]}/{som.split("≈")[0].split("/")[1]||"9"}≈{som.includes("≈")?som.split("≈")[1]:som.split("=")[1]}</span>,<span style={{color:T.green,fontWeight:700}}>{med}</span>]} bg={i%2?"#f9f9f9":"#fff"} />
            ))}
          </tbody>
        </table>
      </div>

      <Card title="Conclusions" color="#d5f5e3" accent={T.green}>
        <p style={{fontSize:13,fontWeight:600}}>b) Effet filtre moyen :</p>
        <p style={{fontSize:13}}>Lisse l'image mais <b>dilue le bruit</b> → les pixels bruités passent de 0 ou 15 à des valeurs intermédiaires, sans retrouver exactement la valeur originale.</p>
        <p style={{fontSize:13,fontWeight:600,marginTop:8}}>d) Effet filtre médian :</p>
        <p style={{fontSize:13}}>Élimine le bruit impulsionnel → les valeurs aberrantes (0 ou 15) ne contribuent pas à la médiane, qui retrouve une valeur représentative du voisinage. <b>Préserve mieux les contours.</b></p>
      </Card>
    </Fold>
  </div>;
}

/* ══════════════════════════════════════════════
   TD3
══════════════════════════════════════════════ */
function TD3(){
  return <div>
    <div style={{background:"linear-gradient(135deg,#7d6608,#b7950b)",color:"#fff",
      padding:18,borderRadius:12,marginBottom:18}}>
      <h2 style={{margin:0,fontSize:18}}>🔬 TD3 – Segmentation</h2>
    </div>

    <Fold title="Exercice 1 – Seuillage Adaptatif" open={true} accent={T.amber}>
      <Card color="#fef9e7" accent={T.amber}>
        <Mat data={[[184,188,72,2],[188,163,22,5],[191,102,1,7],[182,45,2,6]]} label="Image I (4×4, 8-bit)" />
      </Card>

      <Card title="Itération 0 – Calcul de T₀" color="#fef9e7">
        <Formula>Σ = 184+188+72+2+188+163+22+5+191+102+1+7+182+45+2+6 = 1360</Formula>
        <Formula>T₀ = 1360 / 16 = 85</Formula>
      </Card>

      <Card title="Itération 1 (T₀ = 85)" color="#eafaf1">
        <p style={{fontSize:13}}><b>G1 (pixels &gt; 85) :</b> 184, 188, 188, 163, 191, 102, 182 → n₁=7</p>
        <Formula>μ₁ = (184+188+188+163+191+102+182)/7 = 1198/7 ≈ 171.14</Formula>
        <p style={{fontSize:13}}><b>G2 (pixels ≤ 85) :</b> 72, 2, 22, 5, 1, 7, 45, 2, 6 → n₂=9</p>
        <Formula>μ₂ = (72+2+22+5+1+7+45+2+6)/9 = 162/9 = 18.00</Formula>
        <Formula>T₁ = (171.14 + 18.00) / 2 = 189.14 / 2 = 94.57</Formula>
      </Card>

      <Card title="Itération 2 (T₁ = 94.57)" color="#d5f5e3">
        <p style={{fontSize:13}}>Même partition G1/G2 qu'à l'itération 1 (102 &gt; 94.57, 72 &lt; 94.57)</p>
        <Formula>T₂ = (171.14 + 18.00) / 2 = 94.57</Formula>
        <Info type="ok">|T₂ − T₁| = 0 &lt; 0.5 → <b>CONVERGENCE !</b> Seuil final T ≈ 95</Info>
        <p style={{fontSize:13,marginTop:8}}><b>Image binaire résultante :</b></p>
        <Mat data={[[1,1,0,0],[1,1,0,0],[1,1,0,0],[1,0,0,0]]} label="1=lumineux, 0=sombre" />
      </Card>
    </Fold>

    <Fold title="Exercice 2 – Division-Fusion" accent={T.amber}>
      <Info type="info">Critère : variance &lt; 20 → région homogène (ne pas diviser).</Info>

      <Card title="Étape 1 – Variance de l'image entière" color="#fef9e7">
        <Formula>μ = 85,   Var ≈ 6427 ≫ 20 → DIVISER</Formula>
      </Card>

      <Card title="Étape 2 – 4 Quadrants 2×2" color="#fef9e7">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {n:"Q1 ↖",d:[[184,188],[188,163]],m:"180.75",v:"107.7",ok:false},
            {n:"Q2 ↗",d:[[72,2],[22,5]],m:"25.25",v:"786.7",ok:false},
            {n:"Q3 ↙",d:[[191,102],[182,45]],m:"130",v:"3608",ok:false},
            {n:"Q4 ↘",d:[[1,7],[2,6]],m:"4",v:"6.5",ok:true},
          ].map(({n,d,m,v,ok})=>(
            <div key={n} style={{background:ok?"#d5f5e3":"#fdebd0",
              border:`1px solid ${ok?"#27ae60":"#e67e22"}`,borderRadius:8,padding:10}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:4}}>{n} {ok?"✅ GARDER":"❌ DIVISER"}</div>
              <Mat data={d} />
              <div style={{fontSize:12}}>μ={m}, Var≈{v} {ok?"&lt; 20":"> 20"}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Étape 3 – Division en pixels 1×1" color="#eafaf1">
        <p style={{fontSize:13}}>Q1, Q2, Q3 sont divisés en pixels individuels (variance=0 &lt; 20 ✓)</p>
      </Card>

      <Card title="Étape 4 – Fusion" color="#d5f5e3">
        <p style={{fontSize:13}}>On tente de fusionner les pixels adjacents de Q4 et les pixels isolés si la variance jointe &lt; 20.</p>
        <p style={{fontSize:13,marginTop:6}}>Régions finales :</p>
        <ul style={{fontSize:13,paddingLeft:18}}>
          <li><b>R1 = {"{1,2,2,6,7}"}</b> (bottom-right étendu) – variance ≈ 4 &lt; 20 ✅</li>
          <li>Pixels {"{184,188,...}"} restent isolés ou forment des paires si leurs valeurs sont proches</li>
          <li>{"{184,188}"} → μ=186, Var=4 &lt; 20 → fusion possible ✅</li>
        </ul>
        <Info type="info">Résultat : image segmentée en 2 grandes classes – les pixels lumineux (&gt;95) et sombres (≤95). La segmentation confirme le seuillage.</Info>
      </Card>
    </Fold>

    <Fold title="Exercice 3 – Détection de contours Prewitt & Sobel" accent={T.amber}>
      <Card color="#fef9e7" accent={T.amber}>
        <Mat data={[[3,3,1,3,3,3,4],[0,3,3,3,3,3,3],[3,3,3,2,3,3,12],[12,3,3,3,3,12,12],[10,12,2,3,3,12,12],[12,14,12,12,12,12,11],[11,12,12,12,10,12,12]]} label="Image 7×7 (lignes 0–6, col 0–6)" />
        <Info type="warn">On traite uniquement les pixels intérieurs : lignes 1–5, colonnes 1–5 (pas le bord).</Info>
      </Card>

      <Fold title="Calculs détaillés – points clés" open={true} accent="#b7950b">
        {[
          {pt:"(3,1)",v:[[3,3,3],[12,3,3],[10,12,2]],
           gxP:"-3+3+(−12+3)+(−10+2)=0−9−8=−17",gyP:"−3−3−3+10+12+2=−9+24=15",
           gxS:"−3+3+2(−12+3)+(−10+2)=0−18−8=−26",gyS:"−3−6−3+10+24+2=−12+36=24",
           absP:32,absS:50},
          {pt:"(4,2)",v:[[3,3,3],[12,2,3],[14,12,12]],
           gxP:"−3+3+(−12+3)+(−14+12)=0−9−2=−11",gyP:"−3−3−3+14+12+12=−9+38=29",
           gxS:"−3+3+2(−12+3)+(−14+12)=0−18−2=−20",gyS:"−3−6−3+14+24+12=−12+50=38",
           absP:40,absS:58},
          {pt:"(4,4)",v:[[3,3,12],[3,3,12],[12,12,12]],
           gxP:"−3+12+(−3+12)+(−12+12)=9+9+0=18",gyP:"−3−3−12+12+12+12=−18+36=18",
           gxS:"−3+12+2(−3+12)+(−12+12)=9+18+0=27",gyS:"−3−6−12+12+24+12=−21+48=27",
           absP:36,absS:54},
          {pt:"(2,2)",v:[[3,3,2],[3,3,2],[3,3,3]],
           gxP:"−3+2+(−3+2)+(−3+3)=−1−1+0=−2",gyP:"−3−3−2+3+3+3=−8+9=1",
           gxS:"−3+2+2(−3+2)+(−3+3)=−1−2+0=−3",gyS:"−3−6−2+3+6+3=−11+12=1",
           absP:3,absS:4},
        ].map(({pt,v,gxP,gyP,gxS,gyS,absP,absS})=>(
          <Card key={pt} title={`Pixel ${pt} → |G|_Prewitt=${absP}, |G|_Sobel=${absS} ${absP>22?"⚡ CONTOUR":"pas de contour"}`}
            color={absP>22?"#d5f5e3":"#f8f9fa"} accent={absP>22?T.green:T.blue}>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"}}>
              <Mat data={v} label={`Voisinage ${pt}`} />
              <div style={{minWidth:200}}>
                <p style={{fontSize:12,fontWeight:600,color:"#555",margin:"0 0 4px"}}>Prewitt :</p>
                <Formula>Gx = {gxP}</Formula>
                <Formula>Gy = {gyP}</Formula>
                <Formula>|G| = {Math.abs(parseInt(gxP.split("=").pop()||"0"))}+{Math.abs(parseInt(gyP.split("=").pop()||"0"))} = {absP} {absP>22?"✅":"❌"}</Formula>
                <p style={{fontSize:12,fontWeight:600,color:"#555",margin:"8px 0 4px"}}>Sobel :</p>
                <Formula>Gx = {gxS}</Formula>
                <Formula>Gy = {gyS}</Formula>
                <Formula>|G| = {absS} {absS>22?"✅":"❌"}</Formula>
              </div>
            </div>
          </Card>
        ))}
      </Fold>

      <Card title="Tableau récapitulatif complet (|G|_L1 > 22 = contour)" color="#fef9e7" accent={T.amber}>
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:12.5}}>
            <THead cols={["Pixel","Gx_P","Gy_P","|G|_P","Gx_S","Gy_S","|G|_S","Contour?"]} bg={T.amber} />
            <tbody>
              {[
                ["(1,5)",10,8,18,10,8,18,"❌"],
                ["(2,1)",-6,12,18,-6,12,18,"❌"],
                ["(2,5)",18,18,36,27,27,54,"✅"],
                ["(3,1)",-17,15,32,-26,24,50,"✅"],
                ["(3,4)",19,10,29,28,10,38,"✅"],
                ["(3,5)",27,9,36,36,18,54,"✅"],
                ["(4,1)",-17,20,37,-25,31,56,"✅"],
                ["(4,2)",-11,29,40,-20,38,58,"✅"],
                ["(4,3)",1,27,28,2,36,38,"✅"],
                ["(4,4)",18,18,36,27,27,54,"✅"],
                ["(4,5)",18,9,27,27,9,36,"✅"],
                ["(5,2)",-11,19,30,-13,29,42,"✅"],
                ["(5,3)",1,26,27,-1,35,36,"✅"],
                ["(5,4)",9,16,25,9,23,32,"✅"],
              ].map((r,i)=><TRow key={i} vals={r} bg={r[7]==="✅"?"#d5f5e3":i%2?"#f9f9f9":"#fff"} />)}
            </tbody>
          </table>
        </div>
        <Info type="ok">Les pixels contours forment la frontière diagonale entre zone sombre (3) et zone lumineuse (10-14).</Info>
      </Card>
    </Fold>
  </div>;
}

/* ══════════════════════════════════════════════
   TD4
══════════════════════════════════════════════ */
function TD4(){
  return <div>
    <div style={{background:"linear-gradient(135deg,#4a235a,#6c3483)",color:"#fff",
      padding:18,borderRadius:12,marginBottom:18}}>
      <h2 style={{margin:0,fontSize:18}}>🎯 TD4 – Extraction de Caractéristiques</h2>
    </div>

    <Fold title="Exercice 1–2 – Moravec & Harris" open={true} accent={T.purple}>
      <Card color="#f4ecf7" accent={T.purple}>
        <Mat data={[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,100,100,100,100],[0,0,0,100,100,100,100],[0,0,0,100,100,100,100],[0,0,0,100,100,100,100]]} label="Image 7×7 (1-indexée)" />
        <Info type="info">Le coin réel est en (4,4) = coin top-left du bloc blanc. L'image représente un rectangle dans le coin bas-droit.</Info>
      </Card>

      <Fold title="Moravec – Pixel (4,4), seuil=5000" accent={T.purple}>
        <Card color="#f4ecf7">
          <Mat data={[[0,0,0],[0,100,100],[0,100,100]]} label="Fenêtre 3×3 centrée en (4,4)" />
          <p style={{fontSize:13,fontWeight:600,marginTop:8}}>E(dx,dy) = Σ(x,y)∈W [I(x+dx,y+dy) − I(x,y)]²</p>
          {[
            ["E(0,+1) = shift droite","(100−0)²+(100−0)²=20000"],
            ["E(0,−1) = shift gauche","(0−0)²+(0−100)²+(0−100)²=20000"],
            ["E(+1,0) = shift bas","(100−0)²+(100−0)²=20000"],
            ["E(−1,0) = shift haut","(0−0)²+(0−100)²+(0−100)²=20000"],
          ].map(([d,c])=><Formula key={d}>{d} : {c}</Formula>)}
          <Formula>Réponse Moravec = min(20000,20000,20000,20000) = 20000 &gt; 5000 → COIN ✅</Formula>
        </Card>
      </Fold>

      <Fold title="Moravec – Pixel (2,2) (dans zone noire)" accent={T.purple}>
        <Card color="#f4ecf7">
          <Mat data={[[0,0,0],[0,0,0],[0,0,0]]} label="Fenêtre 3×3 de (2,2) = tout zéro" />
          <Formula>E = 0 dans toutes les directions → Réponse = 0 &lt; 5000 → PAS un coin ❌</Formula>
        </Card>
      </Fold>

      <Fold title="Harris – Vérification (4,4), (5,6), (6,6)" open={true} accent={T.purple}>
        <Card title="Point (4,4) – Coin top-left du bloc" color="#f4ecf7">
          <p style={{fontSize:13,marginBottom:8}}>Gradients Ix, Iy dans la fenêtre 3×3 :</p>
          <div style={{overflowX:"auto"}}>
            <table style={{borderCollapse:"collapse",fontSize:12.5}}>
              <THead cols={["Pixel","Ix","Iy","Ix²","Iy²","IxIy"]} bg={T.purple} />
              <tbody>
                {[["(3,3)",100,100,10000,10000,10000],["(3,4)",100,300,10000,90000,30000],
                  ["(3,5)",0,400,0,160000,0],["(4,3)",300,100,90000,10000,30000],
                  ["(4,4)",300,300,90000,90000,90000],["(4,5)",0,400,0,160000,0],
                  ["(5,3)",400,0,160000,0,0],["(5,4)",400,0,160000,0,0],
                  ["(5,5)",0,0,0,0,0],
                  ["Σ","","",520000,520000,160000]
                ].map((r,i)=>(
                  <TRow key={i} vals={r} bg={i===9?"#6c3483":i%2?"#f9f0ff":"#fff"} />
                ))}
              </tbody>
            </table>
          </div>
          <Formula>M = [[520000, 160000], [160000, 520000]]</Formula>
          <Formula>det(M) = 520000² − 160000² = 270.4×10⁹ − 25.6×10⁹ = 244.8×10⁹</Formula>
          <Formula>trace(M) = 1 040 000,   trace(M)² = 1081.6×10⁹</Formula>
          <Formula>R = 244.8×10⁹ − 0.04×1081.6×10⁹ = 244.8×10⁹ − 43.3×10⁹ = 201.5×10⁹ ≫ 0</Formula>
          <Info type="ok">R ≫ 0 → <b>COIN ✅</b></Info>
        </Card>

        <Card title="Point (5,6) – Bord droit + bord haut" color="#f4ecf7">
          <p style={{fontSize:13}}>La fenêtre autour de (5,6) contient des gradients Ix (bord droit) et Iy (bord haut) :</p>
          <Formula>ΣIx² ≈ 410 000,   ΣIy² ≈ 410 000,   ΣIxIy ≈ −90 000</Formula>
          <Formula>det(M) = 410000² − 90000² = 168.1×10⁹ − 8.1×10⁹ = 160×10⁹</Formula>
          <Formula>trace² = 820000² = 672.4×10⁹</Formula>
          <Formula>R = 160×10⁹ − 0.04×672.4×10⁹ = 160×10⁹ − 26.9×10⁹ = 133.1×10⁹ ≫ 0</Formula>
          <Info type="ok">R ≫ 0 → <b>COIN ✅</b> (fenêtre capte les deux bords)</Info>
        </Card>

        <Card title="Point (6,6) – Coin bas-droit" color="#f4ecf7">
          <Formula>ΣIx² ≈ 410 000,   ΣIy² ≈ 410 000,   ΣIxIy ≈ 90 000</Formula>
          <Formula>R = 160×10⁹ − 0.04×672.4×10⁹ ≈ 133×10⁹ ≫ 0</Formula>
          <Info type="ok">R ≫ 0 → <b>COIN ✅</b></Info>
        </Card>
      </Fold>
    </Fold>

    <Fold title="Exercice 3 – Amincissement Zhang-Suen" accent={T.purple}>
      <Card color="#f4ecf7" accent={T.purple}>
        <Mat data={[[0,0,0,0,0,0],[0,1,1,1,1,0],[0,1,1,1,1,0],[0,1,1,1,1,0],[0,0,0,0,0,0]]} label="Image 6×6 (rectangle 4×3)" />
        <Info type="info">Convention : p2=N, p3=NE, p4=E, p5=SE, p6=S, p7=SW, p8=W, p9=NW autour de p.</Info>
      </Card>

      <Fold title="Sous-itération 1 – tableau des pixels intérieurs" accent="#9b59b6">
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:12.5}}>
            <THead cols={["Pixel","N(p)","S(p)","C3: p2·p4·p6=0","C4: p4·p6·p8=0","Action"]} bg={T.purple} />
            <tbody>
              {[
                ["(2,2)","3","1","0×1×1=0 ✓","1×1×0=0 ✓","SUPPRIMER"],
                ["(2,3)","5","1","0×1×1=0 ✓","1×1×1=1 ✗","GARDER"],
                ["(2,4)","5","1","0×1×1=0 ✓","1×1×1=1 ✗","GARDER"],
                ["(2,5)","3","1","0×0×1=0 ✓","0×1×1=0 ✓","SUPPRIMER"],
                ["(3,2)","5","1","1×1×1=1 ✗","—","GARDER"],
                ["(3,3)","8","—","N>6 → C1 échoue","—","GARDER"],
                ["(3,4)","8","—","N>6 → C1 échoue","—","GARDER"],
                ["(3,5)","5","1","1×0×1=0 ✓","0×1×1=0 ✓","SUPPRIMER"],
                ["(4,2)","3","1","1×1×0=0 ✓","1×0×0=0 ✓","SUPPRIMER"],
                ["(4,3)","5","1","1×1×0=0 ✓","1×0×1=0 ✓","SUPPRIMER"],
                ["(4,4)","5","1","1×1×0=0 ✓","1×0×1=0 ✓","SUPPRIMER"],
                ["(4,5)","3","1","1×0×0=0 ✓","0×0×1=0 ✓","SUPPRIMER"],
              ].map((r,i)=><TRow key={i} vals={r} bg={r[5]==="SUPPRIMER"?"#fdebd0":i%2?"#f9f0ff":"#fff"} />)}
            </tbody>
          </table>
        </div>
        <p style={{fontSize:13,marginTop:8}}><b>Supprimés :</b> (2,2),(2,5),(3,5),(4,2),(4,3),(4,4),(4,5)</p>
        <p style={{fontSize:13}}><b>Après sous-it 1 :</b></p>
        <Mat data={[[0,0,0,0,0,0],[0,0,1,1,0,0],[0,1,1,1,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]} label="Image après sous-it 1" />
      </Fold>

      <Fold title="Sous-itération 2 – conditions C3', C4'" accent="#9b59b6">
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:12.5}}>
            <THead cols={["Pixel","N(p)","S(p)","C3': p2·p4·p8=0","C4': p2·p6·p8=0","Action"]} bg={T.purple} />
            <tbody>
              {[
                ["(2,3)","4","1","0×1×0=0 ✓","0×1×0=0 ✓","SUPPRIMER"],
                ["(2,4)","3","1","0×0×1=0 ✓","0×1×1=0 ✓","SUPPRIMER"],
                ["(3,2)","2","1","0×1×0=0 ✓","0×0×0=0 ✓","SUPPRIMER"],
                ["(3,3)","4","2 ✗","S≠1","—","GARDER"],
                ["(3,4)","3","1","1×0×1=0 ✓","1×0×1=0 ✓","SUPPRIMER"],
              ].map((r,i)=><TRow key={i} vals={r} bg={r[5]==="SUPPRIMER"?"#fdebd0":i%2?"#f9f0ff":"#fff"} />)}
            </tbody>
          </table>
        </div>
        <p style={{fontSize:13,marginTop:8}}><b>Résultat final après 1 itération complète :</b></p>
        <Mat data={[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,1,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]} label="Squelette : 1 seul pixel en (3,3)" />
        <Info type="ok">✅ Convergence en 1 itération ! Squelette = pixel central (3,3). Épaisseur 1 pixel ✓</Info>
        <Info type="info">Pour le rectangle 4×3, l'algorithme converge vers le pixel central. C'est correct car la forme est fine.</Info>
      </Fold>

      <Fold title="Questions théoriques sur Zhang-Suen" accent="#9b59b6">
        <Card title="N(p) pour l'extrémité gauche (2,2) de la ligne" color="#f4ecf7">
          <p style={{fontSize:13}}>Dans la 2ème image (1 ligne) :</p>
          <Formula>I(2,2) = extremité gauche → seul voisin = I(2,3) → N(p) = 1</Formula>
          <Formula>C1 : 2 ≤ 1 ≤ 6 → FAUX → pixel NON supprimé ✅ (extrémité protégée)</Formula>
        </Card>
        <Card title="N(p) pour pixel intérieur (2,4)" color="#f4ecf7">
          <Formula>N(2,4) = I(2,3) + I(2,5) = 2 → C1 : 2 ≤ 2 ≤ 6 → vrai</Formula>
          <Formula>Mais S(2,4) = 2 ≠ 1 → pixel non supprimé (topologie préservée)</Formula>
        </Card>
        <Card title="Si S(p) = 1 était violé..." color="#fdf2f8">
          <p style={{fontSize:13}}>S(p) = 1 signifie qu'il n'y a qu'une seule composante connexe autour de p. Si on supprimait p avec S(p) ≥ 2, on <b>déconnecterait l'objet</b> (le couperait en morceaux).</p>
        </Card>
      </Fold>
    </Fold>

    <Fold title="Exercice 4 – Hough Droites (diagonale)" accent={T.purple}>
      <Card color="#f4ecf7" accent={T.purple}>
        <Mat data={[[0,0,0,0,0,0],[0,1,0,0,0,0],[0,0,1,0,0,0],[0,0,0,1,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]} label="Image (pixels aux points (1,1),(2,2),(3,3))" />
      </Card>
      <Card title="Tableau ρ = x·cosθ + y·sinθ" color="#f4ecf7">
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:13}}>
            <THead cols={["Pixel (x,y)","θ=0° ρ=x","θ=45° ρ=(x+y)/√2","θ=90° ρ=y","θ=135° ρ=(y-x)/√2"]} bg={T.purple} />
            <tbody>
              {[["(1,1)","1","1.4","1","0"],["(2,2)","2","2.8","2","0"],["(3,3)","3","4.2","3","0"]].map((r,i)=>(
                <TRow key={i} vals={r} bg={i%2?"#f9f0ff":"#fff"} />
              ))}
            </tbody>
          </table>
        </div>
        <Info type="ok">À θ=135°, ρ=0 pour tous les 3 pixels → 3 votes ! Droite correspondante : y = x (ou x−y=0).</Info>
        <Formula>Vérification : 1−1=0 ✓, 2−2=0 ✓, 3−3=0 ✓ → alignés sur y=x</Formula>
      </Card>
    </Fold>

    <Fold title="Exercice 5 – Deux droites cachées" accent={T.purple}>
      <Card color="#f4ecf7">
        <Mat data={[[0,0,0,0,0],[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,0,0,0,0]]} label="5 pixels contours" />
        <p style={{fontSize:13,margin:"8px 0 4px"}}><b>Pixels (x=col, y=row) :</b> (0,1),(4,1),(1,2),(3,2),(2,3)</p>
        <p style={{fontSize:13,fontWeight:600,marginTop:10}}>Calculs pour θ=135° ρ=(y−x)/√2 :</p>
        <ul style={{fontSize:13,paddingLeft:18}}>
          <li>(0,1) : (1−0)/√2 ≈ 0.7</li>
          <li>(1,2) : (2−1)/√2 ≈ 0.7</li>
          <li>(2,3) : (3−2)/√2 ≈ 0.7 → <b>3 votes à (135°, ≈1)</b></li>
        </ul>
        <p style={{fontSize:13,fontWeight:600,marginTop:8}}>Calculs pour θ=45° ρ=(x+y)/√2 :</p>
        <ul style={{fontSize:13,paddingLeft:18}}>
          <li>(4,1) : 5/√2 ≈ 3.5</li>
          <li>(3,2) : 5/√2 ≈ 3.5</li>
          <li>(2,3) : 5/√2 ≈ 3.5 → <b>3 votes à (45°, ≈4)</b></li>
        </ul>
        <Info type="ok"><b>Droite 1 :</b> θ=135°, ρ≈0.7 → y−x=1 → y=x+1 ✅<br/><b>Droite 2 :</b> θ=45°, ρ≈3.5 → x+y=5 ✅<br/><b>Intersection :</b> (2,3) est sur les deux droites !</Info>
      </Card>
    </Fold>

    <Fold title="Exercice 6 – Hough Cercles (r=2)" accent={T.purple}>
      <Card color="#f4ecf7">
        <Mat data={[[0,0,0,0,0,0,0],[0,0,0,1,0,0,0],[0,0,0,0,0,0,0],[0,1,0,0,0,1,0],[0,0,0,0,0,0,0],[0,0,0,1,0,0,0],[0,0,0,0,0,0,0]]} label="4 pixels de contour" />
        <p style={{fontSize:13,margin:"8px 0 4px"}}><b>Pixels :</b> (x,y) = (3,1),(1,3),(5,3),(3,5)</p>
        <p style={{fontSize:13,fontWeight:600,marginTop:8}}>Centres potentiels (a = x±2, b = y±2) :</p>
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",fontSize:13}}>
            <THead cols={["Pixel","Centres possibles"]} bg={T.purple} />
            <tbody>
              {[
                ["(3,1)","(5,1),(1,1),(3,3),(3,−1)"],
                ["(1,3)","(3,3),(−1,3),(1,5),(1,1)"],
                ["(5,3)","(7,3),(3,3),(5,5),(5,1)"],
                ["(3,5)","(5,5),(1,5),(3,7),(3,3)"],
              ].map((r,i)=><TRow key={i} vals={r} bg={i%2?"#f9f0ff":"#fff"} />)}
            </tbody>
          </table>
        </div>
        <Info type="ok"><b>(3,3) reçoit 4 votes</b> (de tous les pixels) → centre du cercle = (3,3) ✅</Info>
        <Formula>Vérif : d((3,3),(3,1))=2 ✓, d((3,3),(1,3))=2 ✓, d((3,3),(5,3))=2 ✓, d((3,3),(3,5))=2 ✓</Formula>
      </Card>
    </Fold>
  </div>;
}

/* ══════════════════════════════════════════════
   TD5
══════════════════════════════════════════════ */
function TD5(){
  return <div>
    <div style={{background:"linear-gradient(135deg,#0d2137,#1a5276)",color:"#fff",
      padding:18,borderRadius:12,marginBottom:18}}>
      <h2 style={{margin:0,fontSize:18}}>📷 TD5 – Calibrage des Caméras</h2>
    </div>

    <Fold title="Exercice 1 – Paramètres intrinsèques & extrinsèques" open={true} accent={T.blue}>
      <Card title="Q1 – Noms des repères R1, R2, R3" color="#eaf4fb">
        <table style={{borderCollapse:"collapse",fontSize:13,width:"100%"}}>
          <THead cols={["Repère","Nom","Description"]} bg={T.blue} />
          <tbody>
            <TRow vals={["R1","Repère Monde","Système de coordonnées de la scène 3D"]} />
            <TRow vals={["R2","Repère Caméra","Système attaché à la caméra (origine = centre optique)"]} bg="#f0f0f0" />
            <TRow vals={["R3","Repère Capteur (image)","Plan 2D du capteur CCD (pixels)"]} />
          </tbody>
        </table>
      </Card>

      <Card title="Q2a – u₀ et v₀ (capteur 1390×1650)" color="#eaf4fb">
        <Formula>u₀ = 1390 / 2 = 695 pixels</Formula>
        <Formula>v₀ = 1650 / 2 = 825 pixels</Formula>
        <Info type="info">u₀, v₀ = coordonnées du point principal = centre du capteur.</Info>
      </Card>

      <Card title="Q2b – αu et αv avec U₁ et A₁" color="#eaf4fb">
        <p style={{fontSize:13}}>U₁=[163,−141,390] (coord. 3D) → A₁=[351,548] (coord. image)</p>
        <Formula>u = αu × (X/Z) + u₀  →  351 = αu × (163/390) + 695</Formula>
        <Formula>αu × 0.4179 = 351 − 695 = −344  →  αu = −344/0.4179 ≈ −823</Formula>
        <Formula>v = αv × (Y/Z) + v₀  →  548 = αv × (−141/390) + 825</Formula>
        <Formula>αv × (−0.3615) = 548 − 825 = −277  →  αv = −277/(−0.3615) ≈ 766</Formula>
        <Info type="warn">αu est négatif = convention habituelle en vision (axe y inversé).</Info>
      </Card>

      <Card title="Q2c – Vérification sur 3 autres points" color="#d5f5e3" accent={T.green}>
        {[
          {u:"U₂=[145,−125,390]",a:"A₂=[389,579]",uc:"−823×(145/390)+695=−823×0.372+695=−306+695=389 ✅",vc:"766×(−125/390)+825=−245+825=580 ≈ 579 ✅"},
          {u:"U₃=[142,−109,410]",a:"A₃=[410,621]",uc:"−823×(142/410)+695=−285+695=410 ✅",vc:"766×(−109/410)+825=−204+825=621 ✅"},
          {u:"U₄=[124,−88,380]",a:"A₄=[426,648]",uc:"−823×(124/380)+695=−268+695=427 ≈ 426 ✅",vc:"766×(−88/380)+825=−177+825=648 ✅"},
        ].map(({u,a,uc,vc},i)=>(
          <div key={i} style={{marginBottom:8,background:"#f0fff4",padding:"8px 12px",borderRadius:6}}>
            <p style={{fontSize:12,fontWeight:600,margin:"0 0 4px"}}>{u} → {a}</p>
            <p style={{fontSize:12,fontFamily:"monospace",margin:"2px 0",color:"#1e8449"}}>u: {uc}</p>
            <p style={{fontSize:12,fontFamily:"monospace",color:"#1a5276"}}>v: {vc}</p>
          </div>
        ))}
      </Card>

      <Card title="Q2d – Matrice de calibration C" color="#eaf4fb">
        <Formula>{"C = [[-823,  0,  695,  0],\n     [  0, 766,  825,  0],\n     [  0,  0,    1,  0]]"}</Formula>
        <p style={{fontSize:13}}>C est une matrice 3×4 qui mappe les coordonnées 3D (R2) vers les coordonnées image 2D.</p>
      </Card>

      <Card title="Q3 – Matrice de passage M (R3→R2)" color="#fef9e7" accent={T.amber}>
        <p style={{fontSize:13}}>M est une matrice 3×4. Ai = C × M × Mi</p>
        <p style={{fontSize:13,marginTop:6}}>Pour estimer M, on pose le système : pour chaque point i :</p>
        <Formula>Ai = C × M × Mi   (3 équations scalaires par point)</Formula>
        <Formula>Avec 4 points → 8 équations indépendantes → permet d'estimer les 12 paramètres de M.</Formula>
        <p style={{fontSize:13,marginTop:8}}><b>Vérification de M donnée :</b></p>
        <Mat data={[[520,810,470,470],[640,669,632,424],[0.07,0.25,0.97,1]]} label="M (3×4)" />
        <Info type="info">Vérif : C×M×M₁ = A₁? → calculer et comparer avec A₁=[351,548].</Info>
      </Card>
    </Fold>

    <Fold title="Exercice 2 – Focale pour détecter un défaut δ=1mm" accent={T.blue}>
      <Card color="#eaf4fb">
        <p style={{fontSize:13,fontWeight:600}}>Données : Z=1m=1000mm, CCD 4/3 diag=16mm, 1024×768 pixels</p>
        <Step n="1">Taille capteur : W=12.8mm, H=9.6mm</Step>
        <Step n="2">Taille d'un pixel : ku = 12.8/1024 = 0.0125 mm/pixel = 12.5 µm</Step>
        <Step n="3">Pour détecter δ=1mm : il faut que 1mm→ au moins 1 pixel sur le capteur</Step>
        <Formula>Grossissement = f/Z = ku/δ</Formula>
        <Formula>f = Z × ku / δ = 1000 × 0.0125 / 1 = 12.5 mm</Formula>
        <Info type="ok">Focale minimale : f = <b>12.5 mm</b></Info>
      </Card>
    </Fold>

    <Fold title="Exercice 3 – Caméra 640×420, 4/3 diag=16mm, h=1.5m" accent={T.blue}>
      <Card title="a) Taille du pixel" color="#eaf4fb">
        <Formula>W = 16 × 4/5 = 12.8 mm,   H = 16 × 3/5 = 9.6 mm</Formula>
        <Formula>ku = 12.8 / 640 = 0.020 mm = 20 µm   (horizontal)</Formula>
        <Formula>kv = 9.6 / 420 = 0.02286 mm ≈ 22.9 µm   (vertical)</Formula>
        <Info type="warn">Pixels non carrés ! (20 µm × 22.9 µm)</Info>
      </Card>

      <Card title="b) Focale pour espace 3×2.5m à h=1.5m" color="#fef9e7" accent={T.amber}>
        <Formula>fh = Z × W / Scène_x = 1500 × 12.8 / 3000 = 6.4 mm</Formula>
        <Formula>fv = Z × H / Scène_y = 1500 × 9.6 / 2500 = 5.76 mm</Formula>
        <Info type="warn">Deux focales différentes → utiliser f = min(5.76, 6.4) ≈ <b>5.76 mm</b> pour couvrir les 2.5m en hauteur.</Info>
      </Card>

      <Card title="c) Matrice K" color="#eafaf1" accent={T.teal}>
        <Formula>αu = f / ku = 5.76 / 0.020 = 288 pixels</Formula>
        <Formula>αv = f / kv = 5.76 / 0.02286 ≈ 252 pixels</Formula>
        <Formula>u₀ = 640/2 = 320,   v₀ = 420/2 = 210</Formula>
        <Formula>{"K = [[288,  0, 320],\n     [  0, 252, 210],\n     [  0,   0,   1]]"}</Formula>
      </Card>

      <Card title="d) Paramètres extrinsèques (nadir = regard vers le bas)" color="#eaf4fb">
        <p style={{fontSize:13}}>Caméra à h=1.5m, regarde vers le bas (−Z_monde) :</p>
        <Formula>{"R = [[1, 0,  0],\n     [0, -1, 0],\n     [0, 0, -1]]   (retournement axe Z et Y)"}</Formula>
        <Formula>{"t = [0, 0, 1500]ᵀ  mm   (translation verticale)"}</Formula>
      </Card>

      <Card title="e) Modèle de projection complet" color="#fef9e7" accent={T.amber}>
        <Formula>P_image = K × [R | t] × P_monde</Formula>
        <Formula>{"[R|t] = [[1, 0,  0, 0],\n         [0,-1,  0, 0],\n         [0, 0, -1, 1500]]   (mm)"}</Formula>
      </Card>

      <Card title="f) Résolution de la machine de vision" color="#d5f5e3" accent={T.green}>
        <Formula>Rés_x = Scène_x / n_x = 3000 / 640 ≈ 4.69 mm/pixel</Formula>
        <Formula>Rés_y = Scène_y / n_y = 2500 / 420 ≈ 5.95 mm/pixel</Formula>
        <Info type="info">La résolution indique la taille réelle d'un pixel dans la scène. Plus c'est petit, plus c'est précis.</Info>
      </Card>
    </Fold>
  </div>;
}

/* ══════════════════════════════════════════════
   FICHE RÉVISION
══════════════════════════════════════════════ */
function Fiche(){
  return <div>
    <div style={{background:"linear-gradient(135deg,#922b21,#c0392b)",color:"#fff",
      padding:18,borderRadius:12,marginBottom:18}}>
      <h2 style={{margin:0,fontSize:18}}>📝 Fiche de Révision Globale – VPO M1 IA</h2>
      <p style={{margin:"4px 0 0",opacity:.8,fontSize:13}}>Tout ce qu'il faut savoir pour avoir 18/20 ✨</p>
    </div>

    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:12}}>

      <Card title="🖼️ Images & Taille" color="#eaf4fb" accent={T.blue}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>Taille = L × H × bits/8 (octets)</li>
          <li>1 Mo = 1024×1024 octets</li>
          <li>Résolution : pixels = cm/2.54 × DPI</li>
          <li>Sténopé : h = f×H/Z, x=f·X/Z</li>
        </ul>
      </Card>

      <Card title="🎨 Histogramme & Prétraitement" color="#e8f8f5" accent={T.teal}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>Dynamique = [Imin, Imax]</li>
          <li>Recadrage : I' = (I−Imin)×15/(Imax−Imin)</li>
          <li>Luminance = moyenne des pixels</li>
          <li>Contraste = (Imax−Imin)/(Imax+Imin)</li>
          <li>Médian &gt; Moyen pour bruit impulsionnel</li>
        </ul>
      </Card>

      <Card title="✂️ Segmentation" color="#fef9e7" accent={T.amber}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>Adaptatif : T = (μ₁+μ₂)/2 jusqu'à |ΔT|&lt;0.5</li>
          <li>Div-Fusion : variance &lt; seuil → homogène</li>
          <li>Sobel &gt; Prewitt (meilleur SNR)</li>
          <li>|G| = |Gx|+|Gy| (L1) ou √(Gx²+Gy²)</li>
        </ul>
      </Card>

      <Card title="🔍 Harris & Moravec" color="#f4ecf7" accent={T.purple}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>M = [[ΣIx², ΣIxIy],[ΣIxIy, ΣIy²]]</li>
          <li>R = det(M) − k·trace(M)², k=0.04</li>
          <li>R≫0 → coin, R&lt;0 → bord, |R|≈0 → plat</li>
          <li>Moravec : E = min(SSD 4 directions)</li>
        </ul>
      </Card>

      <Card title="〰️ Hough" color="#eafaf1" accent={T.teal}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>Droite : ρ = x·cosθ + y·sinθ</li>
          <li>Voter dans accumulateur H[θ,ρ]</li>
          <li>Cercle : a=xk±r·cosθ, b=yk±r·sinθ</li>
          <li>Max A[a,b] = centre du cercle</li>
        </ul>
      </Card>

      <Card title="🪄 Zhang-Suen" color="#fdf2f8" accent={T.purple}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>C1: 2≤N(p)≤6 (protège extrémités N=1)</li>
          <li>C2: S(p)=1 (protège connectivité)</li>
          <li>It1: C3=p2·p4·p6=0, C4=p4·p6·p8=0</li>
          <li>It2: C3'=p2·p4·p8=0, C4'=p2·p6·p8=0</li>
        </ul>
      </Card>

      <Card title="📷 Calibrage" color="#eaf4fb" accent={T.blue}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>u₀=W/2, v₀=H/2 (point principal)</li>
          <li>αu=f/ku, αv=f/kv</li>
          <li>CCD 4/3 diag d: W=4d/5, H=3d/5</li>
          <li>K=[[αu,0,u₀],[0,αv,v₀],[0,0,1]]</li>
          <li>P_img = K[R|t]P_monde</li>
        </ul>
      </Card>

      <Card title="🚨 Pièges classiques" color="#fdf2f8" accent={T.red}>
        <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.8}}>
          <li>❌ Oublier de diviser par 8 pour les octets</li>
          <li>❌ Confondre rangée (row) et colonne</li>
          <li>❌ Zéro-padding pour les bords !</li>
          <li>❌ Valeurs négatives après convolution → saturer à 0</li>
          <li>❌ S(p) = nb transitions 0→1 (pas 1→0)</li>
          <li>❌ Hough : ρ peut être négatif</li>
          <li>❌ Harris : R&lt;0 = bord (pas coin !)</li>
        </ul>
      </Card>
    </div>

    <Card title="⚡ Formules Express (à mémoriser)" color="#0d2137" accent="#2980b9">
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:6}}>
        {[
          "Taille(o) = L×H×bits/8",
          "h = f×H/Z  (sténopé)",
          "Y = 0.299R + 0.587G + 0.114B",
          "Contraste = (Imax−Imin)/(Imax+Imin)",
          "I' = (I−Imin)×15/(Imax−Imin)",
          "T_adapt = (μ₁+μ₂)/2",
          "ρ = x·cosθ + y·sinθ  (Hough)",
          "R = det(M) − k·trace²(M)  (Harris)",
          "αu = f/ku,  K=[[αu,0,u₀],...]",
          "CCD 4/3 : W=4d/5, H=3d/5",
        ].map((f,i)=>(
          <div key={i} style={{background:"#1a3a5c",color:"#c8e6ff",padding:"6px 10px",
            borderRadius:6,fontSize:12,fontFamily:"monospace"}}>{f}</div>
        ))}
      </div>
    </Card>
  </div>;
}

/* ══════════════════════════════════════════════
   EXAMEN
══════════════════════════════════════════════ */
function Examen(){
  return <div>
    <div style={{background:"linear-gradient(135deg,#1c4966,#2980b9)",color:"#fff",
      padding:18,borderRadius:12,marginBottom:18}}>
      <h2 style={{margin:0,fontSize:18}}>🎓 Mode Préparation Examen – 18/20 Strategy</h2>
    </div>

    <Fold title="🎯 Questions théoriques probables" open={true} accent={T.blue}>
      {[
        {q:"Qu'est-ce que la dynamique d'une image ?",
         r:"La dynamique est l'ensemble des niveaux de gris effectivement présents dans l'image, de Imin à Imax. L'étendue = Imax − Imin. Une image utilisant toute la plage [0, Nmax] a un contraste maximal."},
        {q:"Comparez filtre moyen et filtre médian pour le bruit impulsionnel.",
         r:"Le filtre moyen est linéaire : il fait une moyenne pondérée, donc il 'dilue' le bruit sans l'éliminer. Le filtre médian est non-linéaire : il trie les valeurs et prend la médiane, ignorant les valeurs aberrantes → il élimine le bruit poivre-et-sel sans flouter les contours."},
        {q:"Expliquez le principe du seuillage adaptatif.",
         r:"T₀ = moyenne. À chaque itération : séparer les pixels en G1 (> T) et G2 (≤ T), calculer les moyennes μ₁, μ₂, puis T_new = (μ₁+μ₂)/2. Converge quand |T_new − T| < 0.5. Avantage : automatique, pas besoin de fixer le seuil à la main."},
        {q:"Pourquoi Sobel est-il préféré à Prewitt pour la détection de contours ?",
         r:"Sobel pondère davantage les pixels les plus proches du centre (×2 sur l'axe central) vs Prewitt (×1 partout). Cela réduit la sensibilité au bruit et donne une meilleure estimation du gradient directement sous le pixel traité."},
        {q:"Dans Harris, que signifie R > 0 et R < 0 ?",
         r:"R = det(M) − k·trace(M)². R ≫ 0 → les deux valeurs propres de M sont grandes et comparables → fort changement dans toutes les directions → COIN. R < 0 → une grande valeur propre, une petite → fort changement dans une seule direction → BORD."},
        {q:"Pourquoi la condition C1 (2 ≤ N(p) ≤ 6) protège-t-elle les extrémités dans Zhang-Suen ?",
         r:"Une extrémité d'un squelette a exactement 1 voisin → N(p)=1. C1 exige N≥2, donc la condition échoue et le pixel n'est jamais supprimé. Cela préserve les 'bouts' du squelette."},
        {q:"Qu'est-ce que la Transformation de Hough ?",
         r:"La TH vote dans l'espace des paramètres : chaque pixel de contour vote pour toutes les droites qui le traversent via ρ=x·cosθ+y·sinθ. Les vrais contours linéaires créent des pics dans l'accumulateur. On peut l'étendre aux cercles avec (x−a)²+(y−b)²=r²."},
        {q:"Qu'est-ce que les paramètres intrinsèques d'une caméra ?",
         r:"Les paramètres intrinsèques décrivent l'optique interne de la caméra : focale f, point principal (u₀,v₀), dimensions des pixels (αu=f/ku, αv=f/kv). Ils forment la matrice K qui projette 3D→2D en coordonnées capteur."},
      ].map(({q,r},i)=>(
        <Fold key={i} title={`Q${i+1} – ${q}`} accent={T.blue}>
          <div style={{background:"#e8f4fd",padding:"12px 16px",borderRadius:8,fontSize:13.5,lineHeight:1.7}}>
            <span style={{color:T.green,fontWeight:700}}>✅ Réponse type : </span>{r}
          </div>
        </Fold>
      ))}
    </Fold>

    <Fold title="⚡ Stratégie de révision rapide" open={true} accent={T.green}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:10}}>
        <Card title="Jour J-3 (3h)" color="#d5f5e3" accent={T.green}>
          <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.9}}>
            <li>📚 Lire les résumés de cours (onglet Cours)</li>
            <li>✏️ Refaire TD2 Ex1 (histogramme) à la main</li>
            <li>✏️ Refaire TD3 Ex1 (seuillage adaptatif)</li>
            <li>🧠 Mémoriser les 10 formules express</li>
          </ul>
        </Card>
        <Card title="Jour J-2 (3h)" color="#fef9e7" accent={T.amber}>
          <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.9}}>
            <li>✏️ TD2 Ex2 : convolution H2 à la main</li>
            <li>✏️ TD3 Ex3 : contours Prewitt/Sobel</li>
            <li>✏️ TD4 : Hough Ex4 et Ex5</li>
            <li>✏️ TD4 Ex3 : amincissement</li>
          </ul>
        </Card>
        <Card title="Jour J-1 (2h)" color="#fdf2f8" accent={T.purple}>
          <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.9}}>
            <li>✏️ TD4 Ex2 : Harris detector</li>
            <li>✏️ TD5 : calibrage caméra</li>
            <li>📝 Réviser la fiche de révision</li>
            <li>🎓 Répondre aux 8 questions théoriques</li>
          </ul>
        </Card>
        <Card title="Jour J (examen)" color="#eaf4fb" accent={T.blue}>
          <ul style={{fontSize:13,paddingLeft:18,margin:0,lineHeight:1.9}}>
            <li>📋 Lire TOUT l'énoncé avant de commencer</li>
            <li>✅ Commencer par les exercices faciles</li>
            <li>📐 Toujours préciser les unités</li>
            <li>🔍 Vérifier : Σ H(k) = nb pixels total</li>
            <li>⚠️ Penser au zero-padding pour les bords !</li>
          </ul>
        </Card>
      </div>
    </Fold>

    <Fold title="🏆 Points qui font la différence (18→20)" accent={T.amber}>
      <Card color="#fef9e7" accent={T.amber}>
        <ul style={{fontSize:13.5,paddingLeft:18,lineHeight:2}}>
          <li>Toujours <b>justifier</b> le choix du filtre (médian vs moyen)</li>
          <li>Pour Hough : <b>montrer le tableau des votes</b> et identifier le maximum</li>
          <li>Pour Harris : <b>calculer le tableau Ix,Iy complet</b> puis M, det, trace</li>
          <li>Pour amincissement : faire le tableau N(p),S(p),C3,C4 <b>ligne par ligne</b></li>
          <li>Pour le calibrage : <b>vérifier sur plusieurs points</b> (pas juste un)</li>
          <li>Mentionner les <b>conditions aux bords</b> (zero-padding, miroir)</li>
          <li>Interpréter les résultats : "R≫0 donc c'est un coin car..."</li>
        </ul>
      </Card>
    </Fold>
  </div>;
}

/* ══════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════ */
export default function App(){
  const tabs=["📚 Cours","🖼️ TD1","🧪 TD2","🔬 TD3","🎯 TD4","📷 TD5","📝 Fiche","🎓 Examen"];
  const [active,setActive]=useState(0);
  const pages=[Cours,TD1,TD2,TD3,TD4,TD5,Fiche,Examen];
  const Page=pages[active];

  return (
    <div style={{fontFamily:"'Georgia', serif",background:T.light,minHeight:"100vh",color:"#1a1a2e"}}>
      {/* Header */}
      <div style={{background:T.navy,padding:"14px 20px",position:"sticky",top:0,zIndex:100,
        boxShadow:"0 2px 12px rgba(0,0,0,0.4)"}}>
        <div style={{maxWidth:960,margin:"0 auto"}}>
          <div style={{color:"#fff",fontSize:15,fontWeight:700,marginBottom:8,letterSpacing:.3}}>
            🎓 Vision par Ordinateur – Guide Complet M1 IA
          </div>
          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
            {tabs.map((t,i)=>(
              <button key={i} onClick={()=>setActive(i)} style={{
                padding:"5px 11px",borderRadius:20,border:"none",cursor:"pointer",
                fontSize:12,fontWeight:600,transition:"all .15s",
                background:active===i?"#2980b9":"rgba(255,255,255,0.12)",
                color:active===i?"#fff":"rgba(255,255,255,0.75)",
              }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{maxWidth:960,margin:"0 auto",padding:"20px 16px"}}>
        <Page />
      </div>
    </div>
  );
}
