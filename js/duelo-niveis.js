/* =====================================================================
   NÍVEIS DAS PERGUNTAS PARA OS JOGOS DE EQUIPA CONTRA EQUIPA (js/duelo.js)
   No banco quase não há perguntas "difíceis" e o nível não conta com a sorte, por isso
   as perguntas foram classificadas de novo, uma a uma, só para estes jogos:
     1  vê-se na imagem ou sabe-se do dia a dia
     2  é preciso saber o conceito
     3  é preciso calcular, comparar, distinguir conceitos parecidos ou lembrar sem opções
   Uma pergunta que não esteja aqui (as que o professor cria) fica com o nível do banco.
   As perguntas de mapa e as de resposta livre não entram: ver dueServe em js/duelo.js.
   ===================================================================== */
var DUE_NIVEL = (function () {
  var L = {
    1: /* população e migrações */ 'b02 b11 b14 i001 i002 i003 i005 b29 b30 i007 i009 i010 ' +
      /* cidades */ 'b21 b23 c54 b31 b32 b33 c01 c02 c03 c04 c05 c06 c08 c09 e01 e02 e03 e04 e06 e07 e08 e10 e11 i011 i012 b37 c12 c15 c17 c23 c26 c27 b56 c29 c30 c33 c35 c36 e26 e28 e31 e32 e34 e36 e38 e39 i017 b59 b60 b61 c40 c41 c42 c44 c46 e13 e14 e15 e16 e17 e18 e19 e21 e22 e23 e24 ' +
      /* atividades económicas */ 'b64 b65 g01 g02 g03 g07 g08 g10 g11 g16 g20 i022 b66 g63 g65 g66 g69 g70 g26 g32 g35 g36 g37 g43 g44 g46 g47 g50 g51 g56 g57 g58 i027 g79 g82 g83 g84 g87 i036 g91 g92 g94 g96 g99 g100 g101 ' +
      /* 7.º ano */ 's01 s02 s07 s37 s38 s39 s40 s41 s42 s44 s46 s48 s52 n01 n02 n03 n04 n06 n08 n09 i041 i047 s13 s15 s17 s19 s20 s30 i045 i050 i051 i053 i056 s55 s57 s58 s59 s60 s61 s62 s63 s65 s69 s71 s74 n12 n14 n15 n17 n18 n19 n20 n21 n27 i060 i064 s75 s76 s85 s88 s93 s94 s95 s97 s101 s102 n34 n35 n38 n39 n50 n51 n52 n57 n59 n61 n62 n63 i065 i072',
    2: 'b01 b06 b08 b10 b12 b16 b26 b28 i006 ' +
      'b20 i013 i014 c07 e09 b36 b38 b42 b49 c11 c13 c14 c24 c25 c28 b50 b51 b52 b54 b57 c31 c32 c37 c38 e27 e30 e35 b62 c43 i019 i020 ' +
      'b34 g05 g06 g09 g12 g17 g22 g23 g24 i021 i023 g62 g64 g71 i031 i034 g27 g29 g30 g31 g34 g42 g45 g48 g52 g53 g54 i024 i028 i030 g74 g75 g77 g80 g86 g88 i037 g93 g102 i039 i040 ' +
      's03 s06 s09 s10 s43 s47 s49 s50 n05 n07 n10 i042 i046 s14 s16 s21 s25 s26 s31 s32 i049 i054 i055 s56 s64 s66 s67 s68 n22 n25 n28 n29 i058 i059 i063 s77 s78 s79 s80 s81 s86 s87 s89 s96 n33 n37 n40 n41 n45 n47 n53 n58 n60 n64 i068 i070 i071',
    3: 'b03 b04 b05 b07 b09 b13 b15 i004 b27 i008 ' +
      'b22 e05 b35 b39 b40 b41 c16 i015 b53 b55 b58 c34 e29 e33 e37 i016 i018 e20 ' +
      'g04 g13 g18 g19 g21 i035 g67 g68 i032 i033 b67 g28 g33 g38 g39 g55 g59 i025 i026 i029 g76 g78 g85 i038 g95 g97 g98 ' +
      's04 s05 s08 s11 s12 s51 i043 i044 i048 s18 s27 s28 s29 s35 s36 i052 s70 n13 n16 n23 n24 n26 i057 i061 i062 s90 s91 s98 s99 n36 n46 n48 n49 i066 i067 i069'
  }, m = {};
  [1, 2, 3].forEach(function (n) { L[n].split(' ').forEach(function (id) { m[id] = n; }); });
  return m;
})();

/* Perguntas quase iguais, ou em que uma dá a resposta da outra: numa partida só sai uma de cada grupo. */
var DUE_IGUAIS = ['b38 b42 c24', 'b56 c36 e39', 'b57 c37 e31', 'b27 c14', 'b40 b41', 'b50 b52 c32', 'c29 c33', 'b51 e27', 'b58 c31 e29', 'b33 c08', 'c01 c04', 'e01 e03', 'b39 c25', 'b37 c13', 'b21 b22 c54',
  'b01 b06', 'b05 b07', 'b34 b65 g20', 'b64 g16', 'b66 g24', 'b59 e13 i019', 'b61 e21', 'c40 e22 e24', 'c43 e20', 'c44 b62', 'b54 b55', 'c15 e07', 'c06 b32', 'g10 i021', 'g26 g27 g39', 'g29 g30', 'g50 g51', 'g52 g53 i029', 'g63 g64', 'g75 g80', 'g65 g66',
  's02 s03 s07 s06', 's08 s11', 's31 s26', 's32 s25', 's35 s36', 's37 n08', 's38 n01 i041', 's39 n02 i042', 's43 n06 n10', 's55 n12', 's61 s62', 's69 n19', 's64 s65 s66 n27', 'n15 n16', 'n17 n18', 's74 n20 n21', 's70 n29', 's77 n40', 's89 n53', 's96 n61 n64', 'n33 n34', 'n45 n47', 'n48 n49 s101', 'n57 n59', 'n60 n62 i072', 's57 s58'];
