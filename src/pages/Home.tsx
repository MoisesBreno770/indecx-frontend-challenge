import { SentimentBubbleChart } from "../components/SentimentBubbleChart"

export const Home = () => {
    return (
        <div className="min-h-screen p-6 bg-gray-50 text-gray-800">
            <h1 className="mb-6 text-2xl font-bold">Visualização de Sentimentos</h1>
            <SentimentBubbleChart />
        </div>
    )
}