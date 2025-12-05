import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateJobDescription = async (role: string, skills: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rédige une description de poste professionnelle et attrayante pour un ${role} chez Genuka. Compétences requises : ${skills}. Format HTML simple (sans balises body/html). En français.`,
    });
    return response.text || "Impossible de générer la description.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erreur lors de la génération avec l'IA.";
  }
};

export const generateContract = async (employeeName: string, role: string, salary: number, startDate: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Rédige un contrat de travail formel (CDI) pour la société Genuka (basée à Paris) et l'employé ${employeeName}. Poste: ${role}. Salaire annuel: ${salary}XAF. Date de début: ${startDate}. Utilise un ton juridique professionnel. Formate avec des titres HTML <h3> et des paragraphes <p>.`
        });
        return response.text || "Erreur de génération du contrat.";
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Service indisponible.";
    }
}

export const analyzePayroll = async (data: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyse ces données de paie (anonymisées) et donne 3 insights clés pour le RH (optimisation, écarts, suggestions). Données: ${data}. Réponds en français, format concis.`,
    });
    return response.text || "Analyse indisponible.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erreur d'analyse.";
  }
};

export const assistantChat = async (history: { role: 'user' | 'model', text: string }[], message: string) => {
    try {
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            history: history.map(h => ({
                role: h.role,
                parts: [{ text: h.text }]
            })),
            config: {
                systemInstruction: "Tu es l'assistant IA de Genuka HR. Tu aides les RH à gérer les employés, les tâches et les paies. Tu es professionnel, courtois et efficace."
            }
        });
        const result = await chat.sendMessage({ message });
        return result.text;
    } catch (e) {
        console.error(e);
        return "Désolé, je ne peux pas répondre pour le moment.";
    }
}