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
Tofu|64|6.600|2.100|4
Soja texturizada seca|333|50|33|1.200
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
Ovo frito|240|15.600|1.200|18.600
Frango desfiado|163|31.500|0|3.200
Sobrecoxa de frango assada|233|29|0|12
Alcatra grelhada|241|32|0|12
Contrafilé grelhado|278|32|0|15.500
Costela bovina assada|373|29|0|28
Fígado grelhado|225|30|4.200|9
Lombo de porco assado|210|36|0|6.400
Linguiça grelhada|280|19|0|22
Salmão grelhado|243|26|0|14.500
Sardinha em lata|285|16|0|24
Camarão cozido|90|19|0|0.300
Peito de peru|105|18|3|2
Queijo minas|264|17.400|3.200|20
Requeijão|257|9.600|2.400|23
Ricota|140|12.600|3.800|8
Queijo cottage|98|11|3.400|4.300
Leite em pó|497|25|39|27
Iogurte grego|100|6|9|4
Pão de queijo|363|5|34|25
Biscoito cream cracker|432|10|69|14.400
Bolo simples|330|5|55|10
Quinoa cozida|120|4.400|21|1.900
Grão-de-bico cozido|164|8.900|27|2.600
Lentilha cozida|93|6.300|16.300|0.500
Ervilha|74|4.600|13.400|0.400
Milho verde|98|3.200|17|2.400
Abóbora cozida|48|1.400|10.800|0.700
Cenoura|34|1.300|7.700|0.200
Beterraba cozida|32|1.300|7.200|0.100
Tomate|15|1.100|3.100|0.200
Abacaxi|48|0.900|12.300|0.100
Melancia|33|0.900|8.100|0
Melão|29|0.700|7.500|0
Uva|53|0.700|13.600|0.200
Pera|53|0.600|14|0.100
Kiwi|51|1.300|11.500|0.600
Goiaba|54|1.100|13|0.400
Tangerina|38|0.800|9.600|0.100
Suco de laranja|41|0.700|9.500|0.100
Amendoim torrado|606|22.500|18.700|54
Castanha-do-pará|643|14.500|15|63.500
Amêndoas|581|18.600|29.500|47
Nozes|620|14|18.400|59
Chia|486|17|42|31
Óleo|884|0|0|100
Maionese|302|0.600|7.900|30
Açúcar|387|0|99.500|0
Chocolate ao leite|540|7.200|60|30
Doce de leite|306|5.500|60|6
Barra de proteína|350|30|35|10
Coxinha|283|9.600|34.500|11.800
Pastel de carne|388|10|44|20
Pipoca|448|9.900|70|16
Cerveja|41|0.6|3.300|0`.split('\n').map(l=>{const[n,...v]=l.split('|');return[n,v.map(Number)]}));
