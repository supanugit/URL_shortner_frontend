"use client";
import axios from "axios";
import { useState } from "react";
import { IoMdCopy, IoMdLink, IoMdCheckmark } from "react-icons/io";
import { FaSpinner } from "react-icons/fa";
export default function Home() {
  const [text, setText] = useState("");
  const [shortURL, setShortURL] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleClick = async () => {
    if (!text.trim()) {
      setError("Please enter a URL");
      return;
    }

    // Basic URL validation
    try {
      new URL(text);
    } catch {
      setError("Please enter a valid URL");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}`, {
        url: text,
      });

      if (response.data.data) {
        setShortURL(response.data.data);
      }
    } catch (error) {
      setError("Failed to shorten URL. Please try again.");
      console.error("Error shortening URL:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortURL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Main Content */}
      <div className="flex justify-center items-center p-4 pt-8">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-3">
            <div className="flex justify-center items-center space-x-3">
              <div className="p-3 bg-blue-100 rounded-full">
                <IoMdLink className="text-3xl text-blue-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">URL Shortener</h1>
            <p className="text-gray-600">
              Transform long URLs into short, shareable links
            </p>
          </div>

          {/* Input Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="url-input"
                className="block text-sm font-medium text-gray-700">
                Enter your URL
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <input
                    id="url-input"
                    type="url"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      setError("");
                    }}
                    placeholder="https://example.com/very-long-url-path"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                    disabled={loading}
                  />
                </div>
                <button
                  onClick={handleClick}
                  disabled={loading}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 min-w-[120px]">
                  {loading ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Shortening...</span>
                    </>
                  ) : (
                    <span>Shorten URL</span>
                  )}
                </button>
              </div>
              {error && (
                <p className="text-red-500 text-sm mt-2 flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{error}</span>
                </p>
              )}
            </div>
          </div>

          {/* Result Section */}
          {shortURL && (
            <div className="bg-gray-50 rounded-xl p-6 space-y-4 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-700">
                Your Short URL
              </h3>
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <div className="flex-1 bg-white rounded-lg border border-gray-300 p-3 break-all">
                  <a
                    href={shortURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 hover:underline font-medium">
                    {shortURL}
                  </a>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 min-w-[100px]">
                  {copied ? (
                    <>
                      <IoMdCheckmark className="text-lg" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <IoMdCopy className="text-lg" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-500">
                Click the link to test it, or copy to share with others
              </p>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4">
              <div className="text-blue-600 text-xl font-bold mb-2">Fast</div>
              <p className="text-gray-600 text-sm">Instant URL shortening</p>
            </div>
            <div className="p-4">
              <div className="text-blue-600 text-xl font-bold mb-2">Secure</div>
              <p className="text-gray-600 text-sm">Safe and reliable links</p>
            </div>
            <div className="p-4">
              <div className="text-blue-600 text-xl font-bold mb-2">Free</div>
              <p className="text-gray-600 text-sm">No cost, no limits</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
