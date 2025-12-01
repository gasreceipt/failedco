export default function About() {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="border-2 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h1 className="text-5xl font-black uppercase mb-6">About Failed Co.</h1>
                <div className="space-y-4 text-lg font-medium">
                    <p>
                        Failed Co. is the premier destination for merchandise from the world's most spectacular corporate disasters.
                        We believe that failure should be celebrated, or at least worn ironically.
                    </p>
                    <p>
                        From the accounting scandals of Enron to the subprime mortgage crisis of Lehman Brothers,
                        we have the gear to help you remember the bad times.
                    </p>
                    <div className="bg-yellow-300 border-2 border-black p-4 font-bold mt-8">
                        "It's not a bug, it's a feature." - Anonymous Failed CEO
                    </div>
                </div>
            </div>
        </div>
    );
}
