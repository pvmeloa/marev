/* Alimentos comuns, por 100 g: kcal, proteína, carboidrato, gordura. Valores aproximados. */
const FOODS=Object.fromEntries(`Arroz branco cozido|130|2.500|28|0.3
Arroz integral cozido|124|2.600|26|1
Feijão carioca cozido|76|4.800|13.600|0.5
Feijão preto cozido|77|4.500|14|0.5
Cuscuz de milho pronto|113|2.200|25|0.7
Macaxeira cozida|125|0.6|30|0.3
Batata-doce cozida|77|0.6|18.400|0.1
Batata inglesa cozida|52|1.200|12|0
Inhame cozido|97|2|23|0.2
Macarrão cozido|140|5|29|1
Tapioca (goma)|240|0|60|0
Pão francês|300|8|59|3
Pão de forma|253|9|47|3
Pão integral|250|10|45|3.500
Aveia em flocos|394|14|67|8.500
Granola|420|10|68|12
Peito de frango grelhado|159|32|0|2.500
Patinho grelhado|219|36|0|7.300
Carne moída refogada|212|26.700|0|11
Carne de sol|210|32|0|9
Tilápia grelhada|128|26|0|2.700
Atum em água|116|26|0|1
Ovo cozido|146|13.300|0.6|9.500
Clara de ovo cozida|52|11|0.7|0.2
Queijo coalho|330|24|3|25
Queijo muçarela|300|22.600|3|22
Presunto|94|14.300|2|2.700
Leite integral|60|3|4.700|3.200
Leite desnatado|35|3.400|5|0.2
Iogurte natural|61|4|5|3.300
Iogurte proteico|64|9|5|1
Whey protein (pó)|390|78|8|5
Banana|90|1.200|23|0.2
Morango|32|0.7|7.700|0.3
Maçã|56|0.3|15|0.2
Mamão|42|0.5|11|0.1
Manga|64|0.4|17|0.3
Laranja|46|1|11.500|0.1
Abacate|96|1.200|6|8.400
Pasta de amendoim|600|25|20|50
Castanha de caju|570|18.500|29|46
Legumes cozidos|35|2|6|0.3
Azeite|884|0|0|100
Manteiga|726|0.4|0.1|82
Mel|309|0|84|0
Açaí adoçado|110|0.7|21.500|3.700
Salada de folhas|15|1.300|2.500|0.2
Brócolis cozido|25|2.100|4.400|0.5
Pizza de muçarela|270|12|32|10
Hambúrguer completo|250|13|22|12
Batata frita|290|4|36|14
Refrigerante|40|0|10|0
Cerveja|41|0.6|3.300|0`.split('\n').map(l=>{const[n,...v]=l.split('|');return[n,v.map(Number)]}));
