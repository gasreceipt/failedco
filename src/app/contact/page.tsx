export default function Contact() {
    return (
        <div className="p-8 max-w-2xl mx-auto">
            <div className="border-2 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h1 className="text-5xl font-black uppercase mb-6">Contact Us</h1>
                <form className="space-y-4">
                    <div>
                        <label className="block font-bold mb-1 uppercase">Name</label>
                        <input type="text" className="w-full border-2 border-black p-2 bg-gray-50 focus:bg-white focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow" />
                    </div>
                    <div>
                        <label className="block font-bold mb-1 uppercase">Email</label>
                        <input type="email" className="w-full border-2 border-black p-2 bg-gray-50 focus:bg-white focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow" />
                    </div>
                    <div>
                        <label className="block font-bold mb-1 uppercase">Message</label>
                        <textarea rows={5} className="w-full border-2 border-black p-2 bg-gray-50 focus:bg-white focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow"></textarea>
                    </div>
                    <button type="button" className="web1-button w-full bg-blue-600 text-white hover:bg-blue-700 border-black">
                        SEND MESSAGE
                    </button>
                </form>
            </div>
        </div>
    );
}
