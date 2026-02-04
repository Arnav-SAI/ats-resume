import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Upload, FileText, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

const Dashboard = () => {
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState(null);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleAnalyze = async () => {
        if (!file || !jobDescription) {
            setError('Please provide both a resume and a job description.');
            return;
        }

        setLoading(true);
        setError('');
        setResults(null);

        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jobDescription', jobDescription);

        try {
            const res = await api.post('/analyze/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setResults(res.data);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Analysis failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
            {/* Header */}
            <header className="border-b-2 border-black bg-white sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-xl font-mono font-bold tracking-tight uppercase bg-black text-white px-2 py-1">ResumeLab</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-mono font-bold border-2 border-black px-2 py-1 bg-yellow-300 shadow-[2px_2px_0px_0px_black]">GUEST_MODE</span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left: Inputs */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl font-black uppercase mb-2">Input Data</h1>
                            <p className="font-mono text-sm text-gray-600">
                                // Upload source documents for processing
                            </p>
                        </div>

                        {error && (
                            <div className="border-2 border-red-500 bg-red-50 p-4 font-mono text-sm text-red-600 flex items-center gap-2">
                                <AlertCircle className="w-5 h-5" />
                                {error}
                            </div>
                        )}

                        {/* Resume Upload */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold font-mono uppercase bg-black text-white px-2 py-1 inline-block">1. target_resume.pdf</label>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept=".pdf,.docx"
                            />
                            <div
                                onClick={handleUploadClick}
                                className={`retro-card p-10 hover:bg-gray-50 transition-colors cursor-pointer text-center group border-dashed ${file ? 'bg-green-50 border-green-500' : ''}`}
                            >
                                <div className="w-16 h-16 border-2 border-black rounded-none flex items-center justify-center mx-auto mb-4 bg-white group-hover:-translate-y-1 transition-transform shadow-[4px_4px_0px_0px_black]">
                                    {file ? <FileText className="w-8 h-8 text-green-600" /> : <Upload className="w-8 h-8 text-black" />}
                                </div>
                                <h3 className="text-lg font-bold uppercase">{file ? file.name : 'Drop File Here'}</h3>
                                <p className="text-xs font-mono mt-2 text-gray-500">
                                    {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'PDF/DOCX MAX 5MB'}
                                </p>
                            </div>
                        </div>

                        {/* Job Description */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold font-mono uppercase bg-black text-white px-2 py-1 inline-block">2. job_description.txt</label>
                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                className="w-full h-64 retro-input p-6 font-mono text-sm resize-none"
                                placeholder="PASTE_JOB_DESCRIPTION_HERE..."
                            ></textarea>
                        </div>

                        <button
                            onClick={handleAnalyze}
                            disabled={loading}
                            className="w-full retro-btn py-4 text-xl font-black uppercase tracking-widest bg-black text-white hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : 'Initialize Analysis'}
                        </button>
                    </div>

                    {/* Right: Results */}
                    <div className={`flex flex-col ${results ? '' : 'items-center justify-center text-center'} p-8 border-2 border-black bg-white shadow-[8px_8px_0px_0px_black] min-h-[500px]`}>
                        {!results ? (
                            <>
                                <div className="w-24 h-24 border-2 border-black bg-gray-100 flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_black]">
                                    <FileText className="w-10 h-10 text-gray-400" />
                                </div>
                                <div className="max-w-md space-y-2">
                                    <h3 className="text-2xl font-bold uppercase">Awaiting Input</h3>
                                    <p className="font-mono text-xs text-gray-600 leading-relaxed max-w-xs mx-auto">
                                        [Status: Idle]<br />
                                        Please upload a resume and job description to begin the matching sequence.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <div className="space-y-8 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="border-b-2 border-black pb-6 flex justify-between items-end">
                                    <div>
                                        <h2 className="text-3xl font-black uppercase">Analysis Report</h2>
                                        <p className="font-mono text-xs text-gray-500">ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-6xl font-black">{results.score}%</div>
                                        <div className="font-mono text-xs font-bold uppercase bg-black text-white px-2 inline-block">Match Score</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="retro-card p-4 bg-green-50">
                                        <h4 className="font-bold text-sm uppercase mb-2 flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4" /> Detected Keywords
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {results.matches.length > 0 ? results.matches.map(word => (
                                                <span key={word} className="text-xs font-mono bg-white border border-black px-2 py-1">{word}</span>
                                            )) : <span className="text-xs font-mono text-gray-500">None detected</span>}
                                        </div>
                                    </div>

                                    <div className="retro-card p-4 bg-red-50">
                                        <h4 className="font-bold text-sm uppercase mb-2 flex items-center gap-2">
                                            <AlertCircle className="w-4 h-4" /> Missing Keywords
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {results.missing.length > 0 ? results.missing.map(word => (
                                                <span key={word} className="text-xs font-mono bg-white border border-black px-2 py-1 opacity-60">{word}</span>
                                            )) : <span className="text-xs font-mono text-gray-500">None missing!</span>}
                                        </div>
                                    </div>
                                </div>

                                <div className="retro-card p-6">
                                    <h4 className="font-bold text-sm uppercase mb-4 border-b-2 border-dashed border-black pb-2">Parsed Text Preview</h4>
                                    <p className="font-mono text-xs leading-relaxed text-gray-600 max-h-64 overflow-y-auto">
                                        {results.parsedTextPreview}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
