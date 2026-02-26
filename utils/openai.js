import "dotenv/config"
const getOpenAIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "user",
                    content: message,
                },
            ],
        }),
    };
    try {
        const response = await fetch(
            "https://api.openai.com/v1/chat/completions",
            options,
        );
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error(error);
        throw new Error("An error occurred while fetching the response.");
    }
};
export default getOpenAIResponse;

// mongodb+srv://admin:admin@cluster2.iqaf3qx.mongodb.net/?appName=Cluster2
