import java.util.Random;
import java.util.Scanner;

/**
 * Jogo AGRO FORTE SUSTENTÁVEL - Simulação de fazenda ecológica
 * Conceito: Gerencie uma fazenda sustentável, plante alimentos, cuide do solo
 * e acumule pontos de sustentabilidade. Quanto mais equilibrado, maior a produtividade!
 * 
 * @author AgroForte Dev Team
 * @version 1.0
 */
public class AgroForteSustentavel {
    
    // ==================== ATRIBUTOS DO JOGO ====================
    private static final int NUM_PLOTS = 4;          // 4 parcelas de cultivo
    private static final int MAX_STAGE = 3;          // estágio máximo da planta (madura)
    
    private int[] plotStages;                        // estágio de cada parcela (0=vazio,1=broto,2=crescimento,3=madura)
    private int water;                               // recurso água
    private int food;                                // alimentos produzidos
    private int ecoPoints;                           // pontos de sustentabilidade
    private int sustainability;                      // nível de sustentabilidade (0-100)
    private int day;                                 // dias passados na fazenda
    
    private Random random;
    private Scanner scanner;
    
    // ==================== CONSTRUTOR ====================
    public AgroForteSustentavel() {
        plotStages = new int[NUM_PLOTS];
        for (int i = 0; i < NUM_PLOTS; i++) {
            plotStages[i] = 0;    // todas as parcelas iniciam vazias
        }
        water = 150;               // começa com 150 unidades de água
        food = 20;                // estoque inicial de comida
        ecoPoints = 10;           // pontos ecológicos iniciais
        sustainability = 50;      // sustentabilidade média
        day = 1;
        random = new Random();
        scanner = new Scanner(System.in);
    }
    
    // ==================== MÉTODOS PRINCIPAIS ====================
    
    /**
     * Exibe o menu principal do jogo
     */
    public void showMenu() {
        System.out.println("\n" + "=".repeat(60));
        System.out.println("   🌾🌱🌍   AGRO FORTE SUSTENTÁVEL   🌍🌱🌾");
        System.out.println("=".repeat(60));
        System.out.println("1. 🌱 Plantar em uma parcela");
        System.out.println("2. 💧 Regar plantas (crescimento natural)");
        System.out.println("3. 🌿 Adubação Orgânica (acelera crescimento)");
        System.out.println("4. ✂️ Colheita Sustentável");
        System.out.println("5. ☀️ Energia Solar (gerar recursos)");
        System.out.println("6. 📊 Status da Fazenda");
        System.out.println("7. 🌎 Próximo Dia (ciclo natural)");
        System.out.println("0. 🚪 Sair do Jogo");
        System.out.println("=".repeat(60));
        System.out.print("👉 Escolha sua ação: ");
    }
    
    /**
     * Exibe o status atual da fazenda
     */
    public void showStatus() {
        System.out.println("\n" + "━".repeat(55));
        System.out.println("📋 ** STATUS DA FAZENDA AGROFORTE **");
        System.out.println("━".repeat(55));
        System.out.println("📆 Dia: " + day);
        System.out.println("💧 Água disponível: " + water + " L");
        System.out.println("🥬 Alimentos no silo: " + food + " kg");
        System.out.println("✨ Pontos EcoSustentáveis: " + ecoPoints);
        
        // Barra de sustentabilidade visual
        System.out.print("🌿 Sustentabilidade: ");
        int barLength = 30;
        int filled = (sustainability * barLength) / 100;
        System.out.print("[");
        for (int i = 0; i < barLength; i++) {
            if (i < filled) System.out.print("█");
            else System.out.print("░");
        }
        System.out.println("] " + sustainability + "%");
        
        // Exibir parcelas de cultivo
        System.out.println("\n🌾 PARCELAS DE CULTIVO:");
        for (int i = 0; i < NUM_PLOTS; i++) {
            String statusPlot;
            switch (plotStages[i]) {
                case 0: statusPlot = "🌱 Terra Fértil (vazia)"; break;
                case 1: statusPlot = "🌿 Broto plantado"; break;
                case 2: statusPlot = "🌾 Em crescimento forte"; break;
                case 3: statusPlot = "🌽 MADURA - pronta pra colheita"; break;
                default: statusPlot = "???";
            }
            System.out.println("   Parcela " + (i+1) + ": " + statusPlot);
        }
        
        // Dica baseada na sustentabilidade
        System.out.println("\n💡 DICA ECO: " + getSustainabilityTip());
        System.out.println("━".repeat(55));
    }
    
    /**
     * Retorna dica baseada no nível de sustentabilidade
     */
    private String getSustainabilityTip() {
        if (sustainability >= 80) {
            return "🌟 SOLO VIVO! Sua sustentabilidade alta gera bônus na colheita!";
        } else if (sustainability >= 60) {
            return "✅ Bom trabalho! Mantenha a adubação verde para melhorar ainda mais.";
        } else if (sustainability >= 40) {
            return "⚠️ Sustentabilidade média. Invista em energia solar e adubo orgânico.";
        } else if (sustainability >= 20) {
            return "🌧️ Solo cansado! Use adubação e evite desperdício de água.";
        } else {
            return "🔴 ALERTA: solo degradado! Recupere com práticas agroecológicas urgentes.";
        }
    }
    
    /**
     * Ação de plantar em uma parcela vazia
     */
    public void plantAction() {
        System.out.println("\n🌱 ** PLANTIO SUSTENTÁVEL **");
        System.out.println("Escolha a parcela para plantar (1-" + NUM_PLOTS + "):");
        
        int plot = getPlotChoice();
        if (plot == -1) return;
        
        if (plotStages[plot] != 0) {
            System.out.println("❌ Esta parcela já possui plantas! Colha ou aguarde.");
            return;
        }
        
        // Custo de água base, influenciado pela sustentabilidade
        int waterCost = 12;
        if (sustainability >= 70) waterCost = 8;   // solo saudável economiza água
        else if (sustainability <= 25) waterCost = 18; // solo degradado exige mais
        
        if (water < waterCost) {
            System.out.println("💧 Água insuficiente! Necessário " + waterCost + " L.");
            System.out.println("💡 Dica: Use energia solar para gerar água.");
            return;
        }
        
        water -= waterCost;
        plotStages[plot] = 1;  // broto plantado
        
        // Pequeno ganho de eco por plantar (prática regenerativa)
        int ecoGain = 2;
        ecoPoints += ecoGain;
        sustainability = Math.min(100, sustainability + 2);
        
        System.out.println("✅ Plantio realizado na parcela " + (plot+1) + "!");
        System.out.println("   - Consumo de água: " + waterCost + " L");
        System.out.println("   + " + ecoGain + " pontos eco");
        System.out.println("   + 2% de sustentabilidade");
    }
    
    /**
     * Ação de regar plantas (crescimento natural)
     */
    public void waterAction() {
        System.out.println("\n💧 ** REGAGEM ECO-EFICIENTE **");
        System.out.println("Escolha a parcela para regar (1-" + NUM_PLOTS + "):");
        
        int plot = getPlotChoice();
        if (plot == -1) return;
        
        if (plotStages[plot] == 0) {
            System.out.println("❌ Parcela vazia! Plante antes de regar.");
            return;
        }
        
        if (plotStages[plot] == MAX_STAGE) {
            System.out.println("🌽 Esta planta já está madura! Colha antes de replantar.");
            return;
        }
        
        int waterCost = 5;
        if (sustainability >= 65) waterCost = 3;   // irrigação eficiente
        else if (sustainability <= 20) waterCost = 8;
        
        if (water < waterCost) {
            System.out.println("💧 Água insuficiente! Necessário " + waterCost + " L para regar.");
            return;
        }
        
        water -= waterCost;
        plotStages[plot] = Math.min(MAX_STAGE, plotStages[plot] + 1);
        
        // Regar aumenta sustentabilidade (prática responsável)
        int sustGain = 2;
        sustainability = Math.min(100, sustainability + sustGain);
        ecoPoints += 1;
        
        String stageName = (plotStages[plot] == 2) ? "crescimento" : "madura";
        System.out.println("💦 Parcela regada! Agora está em estágio de " + stageName + ".");
        System.out.println("   + " + sustGain + "% sustentabilidade, +1 ponto eco.");
    }
    
    /**
     * Adubação orgânica - acelera o crescimento sem custo de água alto
     */
    public void fertilizeAction() {
        System.out.println("\n🌿 ** ADUBAÇÃO ORGÂNICA & VERDE **");
        System.out.println("Escolha a parcela para adubar (1-" + NUM_PLOTS + "):");
        
        int plot = getPlotChoice();
        if (plot == -1) return;
        
        if (plotStages[plot] == 0 || plotStages[plot] == MAX_STAGE) {
            System.out.println("❌ Adubo só funciona em plantas em desenvolvimento (broto ou crescendo).");
            return;
        }
        
        int waterCost = 7;
        if (sustainability < 30) waterCost = 11;
        
        if (water < waterCost) {
            System.out.println("💧 Água insuficiente para preparar o adubo! Precisa de " + waterCost + " L.");
            return;
        }
        
        water -= waterCost;
        plotStages[plot] = Math.min(MAX_STAGE, plotStages[plot] + 1);
        
        // Grande ganho de sustentabilidade e eco points
        int sustGain = 8;
        int ecoGain = 5;
        sustainability = Math.min(100, sustainability + sustGain);
        ecoPoints += ecoGain;
        
        System.out.println("✨ Adubo orgânico aplicado! A planta avançou um estágio.");
        System.out.println("   + " + sustGain + "% sustentabilidade, +" + ecoGain + " pontos eco.");
        System.out.println("   🌱 Solo mais fértil e biodiverso!");
    }
    
    /**
     * Colheita sustentável - coleta todas as plantas maduras
     */
    public void harvestAction() {
        System.out.println("\n✂️ ** COLHEITA SUSTENTÁVEL **");
        
        int harvested = 0;
        int totalFood = 0;
        int totalEco = 0;
        
        // Bônus baseado na sustentabilidade
        double bonusMultiplier = 1.0;
        int ecoBonus = 0;
        
        if (sustainability >= 80) {
            bonusMultiplier = 1.8;
            ecoBonus = 8;
            System.out.println("🌟 BÔNUS MÁXIMO! Solo super regenerativo!");
        } else if (sustainability >= 60) {
            bonusMultiplier = 1.4;
            ecoBonus = 5;
            System.out.println("✅ Bônus de sustentabilidade ativado!");
        } else if (sustainability >= 40) {
            bonusMultiplier = 1.1;
            ecoBonus = 2;
        } else if (sustainability < 20) {
            bonusMultiplier = 0.7;
            ecoBonus = 0;
            System.out.println("⚠️ Solo degradado: colheita reduzida.");
        }
        
        for (int i = 0; i < NUM_PLOTS; i++) {
            if (plotStages[i] == MAX_STAGE) {
                int baseFood = 15;
                int gainedFood = (int)(baseFood * bonusMultiplier);
                totalFood += gainedFood;
                totalEco += (4 + ecoBonus);
                plotStages[i] = 0;  // parcela volta a ficar vazia
                harvested++;
            }
        }
        
        if (harvested == 0) {
            System.out.println("❌ Nenhuma parcela com planta madura para colher.");
            System.out.println("💡 Plante, regue ou use adubo para acelerar o ciclo.");
            return;
        }
        
        food += totalFood;
        ecoPoints += totalEco;
        // Colheita sustentável regenera o solo
        int regeneration = harvested * 3;
        sustainability = Math.min(100, sustainability + regeneration);
        
        System.out.println("🎉 Colheita realizada! " + harvested + " parcela(s) colhida(s).");
        System.out.println("   🥬 +" + totalFood + " kg de alimentos");
        System.out.println("   ✨ +" + totalEco + " pontos eco");
        System.out.println("   🌱 +" + regeneration + "% sustentabilidade (regeneração do solo)");
    }
    
    /**
     * Energia solar - recurso renovável que gera água e sustentabilidade
     */
    public void solarEnergyAction() {
        System.out.println("\n☀️ ** ENERGIA SOLAR & CAPTAÇÃO DE ÁGUA DA CHUVA **");
        
        int waterGain = 12;
        int ecoGain = 8;
        int sustGain = 6;
        
        // Eficiência melhorada com alta sustentabilidade
        if (sustainability >= 75) {
            waterGain = 18;
            ecoGain = 12;
            sustGain = 10;
            System.out.println("🔆 PAINÉIS SOLARES DE ALTA EFICIÊNCIA!");
        } else if (sustainability <= 25) {
            waterGain = 7;
            ecoGain = 4;
            sustGain = 3;
            System.out.println("☁️ Sistema solar básico ativado.");
        }
        
        water += waterGain;
        ecoPoints += ecoGain;
        sustainability = Math.min(100, sustainability + sustGain);
        
        System.out.println("⚡ Energia limpa gerada com sucesso!");
        System.out.println("   💧 +" + waterGain + " L de água");
        System.out.println("   ✨ +" + ecoGain + " pontos eco");
        System.out.println("   🌿 +" + sustGain + "% sustentabilidade");
    }
    
    /**
     * Avança para o próximo dia - eventos naturais e simulação ecológica
     */
    public void nextDay() {
        System.out.println("\n🌎 ** INÍCIO DE UM NOVO DIA NA FAZENDA **");
        day++;
        
        // Evento aleatório de sustentabilidade
        int event = random.nextInt(100);
        
        if (event < 15) {
            // Evento positivo: chuva benéfica
            int rainWater = random.nextInt(10) + 8;
            water += rainWater;
            System.out.println("🌧️ CHUVA LEVE! +" + rainWater + " L de água captada naturalmente.");
        } else if (event < 25 && sustainability < 40) {
            // Evento negativo se sustentabilidade baixa
            int erosion = random.nextInt(6) + 2;
            water = Math.max(0, water - erosion);
            System.out.println("⚠️ Erosão do solo devido à baixa sustentabilidade! -" + erosion + " L de água.");
        } else if (event > 85 && sustainability > 60) {
            // Biodiversidade atrai polinizadores
            int ecoBonus = random.nextInt(6) + 3;
            ecoPoints += ecoBonus;
            System.out.println("🐝 POLINIZADORES APARECERAM! +" + ecoBonus + " pontos eco pela biodiversidade.");
        }
        
        // Consumo de água por dia (manutenção)
        int dailyWaterUsage = 5;
        if (sustainability < 30) dailyWaterUsage = 8;
        else if (sustainability > 70) dailyWaterUsage = 3;
        
        water = Math.max(0, water - dailyWaterUsage);
        
        // Pequena regeneração natural da sustentabilidade se houver plantas
        boolean hasPlants = false;
        for (int stage : plotStages) {
            if (stage > 0 && stage < MAX_STAGE) hasPlants = true;
        }
        if (hasPlants && sustainability < 100) {
            sustainability = Math.min(100, sustainability + 1);
        }
        
        // Sistema de cheque de fome (game over parcial)
        if (food <= 0 && water <= 5) {
            System.out.println("\n💀 RECURSOS ESGOTADOS! A fazenda entrou em colapso.");
            System.out.println("GAME OVER - Seu legado agroecológico terminou no dia " + day);
            System.exit(0);
        }
        
        System.out.println("📆 Dia " + day + " amanheceu.");
        System.out.println("💧 Consumo de manutenção: " + dailyWaterUsage + " L");
        System.out.println("🌾 O ciclo da natureza segue...");
        
        // Pequeno crescimento automático em sustentabilidade média
        if (sustainability > 50 && random.nextBoolean()) {
            System.out.println("🌿 Microrganismos do solo ativos! Pequena melhora natural.");
            sustainability = Math.min(100, sustainability + 1);
        }
    }
    
    /**
     * Obtém a escolha da parcela do usuário
     * @return índice da parcela (0-based) ou -1 se inválido
     */
    private int getPlotChoice() {
        try {
            int plot = Integer.parseInt(scanner.nextLine()) - 1;
            if (plot >= 0 && plot < NUM_PLOTS) {
                return plot;
            } else {
                System.out.println("❌ Parcela inválida! Escolha entre 1 e " + NUM_PLOTS);
                return -1;
            }
        } catch (NumberFormatException e) {
            System.out.println("❌ Entrada inválida! Digite um número.");
            return -1;
        }
    }
    
    /**
     * Verifica condições de vitória ou objetivos sustentáveis
     */
    public void checkAchievements() {
        if (sustainability >= 90 && food >= 100 && ecoPoints >= 80) {
            System.out.println("\n🏆✨ ** VITÓRIA SUSTENTÁVEL! ✨🏆");
            System.out.println("Parabéns! Você alcançou o status de FAZENDA AGROFORTE MODELO!");
            System.out.println("Solo regenerado, comunidade fortalecida e produção ecológica.");
            System.out.println("🌍 Obrigado por construir um futuro mais verde!");
            System.exit(0);
        }
    }
    
    /**
     * Executa o loop principal do jogo
     */
    public void run() {
        System.out.println("\n🌿🌾 BEM-VINDO AO AGRO FORTE SUSTENTÁVEL! 🌾🌿");
        System.out.println("Sua missão: administrar uma fazenda produtiva e ecologicamente correta.");
        System.out.println("Plante, colha, use energia renovável e mantenha o solo vivo!\n");
        
        int option;
        do {
            showStatus();
            showMenu();
            
            try {
                option = Integer.parseInt(scanner.nextLine());
            } catch (NumberFormatException e) {
                System.out.println("❌ Opção inválida! Tente novamente.");
                option = -1;
                continue;
            }
            
            switch (option) {
                case 1:
                    plantAction();
                    break;
                case 2:
                    waterAction();
                    break;
                case 3:
                    fertilizeAction();
                    break;
                case 4:
                    harvestAction();
                    break;
                case 5:
                    solarEnergyAction();
                    break;
                case 6:
                    showStatus();
                    break;
                case 7:
                    nextDay();
                    break;
                case 0:
                    System.out.println("\n🌱 Obrigado por cultivar um futuro sustentável! Até logo.");
                    System.out.println("Sua fazenda deixou um legado verde para o planeta.");
                    break;
                default:
                    System.out.println("❌ Opção inválida! Escolha entre 0 e 7.");
            }
            
            checkAchievements();
            
            // Pequena pausa para leitura
            if (option != 0 && option != 6) {
                System.out.println("\nPressione ENTER para continuar...");
                scanner.nextLine();
            }
            
        } while (option != 0);
        
        scanner.close();
    }
    
    // ==================== MAIN ====================
    public static void main(String[] args) {
        AgroForteSustentavel jogo = new AgroForteSustentavel();
        jogo.run();