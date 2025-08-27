import React, { useEffect, useState } from "react";
import {
  Printer,
  Zap,
  Palette,
  CircuitBoard,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import mqtt from "mqtt";

const Idealab = () => {
  const [scrollY, setScrollY] = useState(0);
  const [labStatus, setLabStatus] = useState("unknown");
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const [lastUpdate, setLastUpdate] = useState(null);
  const [client, setClient] = useState(null);
  const [updateTimer, setUpdateTimer] = useState(null);
  const [isWaiting, setIsWaiting] = useState(false);
  const [waitTimeRemaining, setWaitTimeRemaining] = useState(0);
  const [autoFreeTimer, setAutoFreeTimer] = useState(null); // New timer for auto-free
  const [timeUntilFree, setTimeUntilFree] = useState(0); // Countdown for auto-free

  // Function to manually test MQTT by sending a message
  const testMQTT = () => {
    if (client && connectionStatus === "connected") {
      const testStatus = labStatus === "free" ? "occupied" : "free";
      client.publish("lab/status", testStatus, { qos: 1 });
      console.log(`📤 Sent test message: ${testStatus}`);
    }
  };

  // Function to update lab status with proper timing
  const updateLabStatus = (newStatus) => {
    const status = newStatus.toLowerCase().trim();

    // Clear any existing timers
    if (updateTimer) {
      clearTimeout(updateTimer);
      setUpdateTimer(null);
    }
    if (autoFreeTimer) {
      clearInterval(autoFreeTimer);
      setAutoFreeTimer(null);
    }

    // If status is changing to "occupied", add a 10-second delay
    if (status === "occupied" && labStatus !== "occupied") {
      console.log(
        "🕐 Lab became occupied, waiting 10 seconds before updating..."
      );
      setIsWaiting(true);
      setWaitTimeRemaining(10);

      // Start countdown for the 10-second delay
      const countdownInterval = setInterval(() => {
        setWaitTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            setIsWaiting(false);
            setLabStatus(status);
            setLastUpdate(new Date());
            console.log("✅ Timer completed, status updated to occupied");

            // Start the 2-minute auto-free countdown
            startAutoFreeCountdown();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Set the main timer
      const timer = setTimeout(() => {
        setIsWaiting(false);
        setLabStatus(status);
        setLastUpdate(new Date());
        setUpdateTimer(null);
        console.log("✅ Lab status updated to occupied after 10-second delay");

        // Start the 2-minute auto-free countdown
        startAutoFreeCountdown();
      }, 10000);

      setUpdateTimer(timer);
    } else if (status === "free") {
      // For "free" status, update immediately and clear auto-free timer
      console.log(`📨 Lab status updated to free`);
      setLabStatus(status);
      setLastUpdate(new Date());
      setIsWaiting(false);
      setWaitTimeRemaining(0);
      setTimeUntilFree(0);

      // Clear auto-free timer since lab is now free
      if (autoFreeTimer) {
        clearInterval(autoFreeTimer);
        setAutoFreeTimer(null);
      }
    } else {
      // For other statuses, update immediately
      console.log(`📨 Immediate status update: ${status}`);
      setLabStatus(status);
      setLastUpdate(new Date());
      setIsWaiting(false);
      setWaitTimeRemaining(0);
    }
  };

  // Function to start the 2-minute countdown until auto-free
  const startAutoFreeCountdown = () => {
    setTimeUntilFree(120); // 2 minutes = 120 seconds

    const interval = setInterval(() => {
      setTimeUntilFree((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setAutoFreeTimer(null);
          console.log(
            "⏰ 2 minutes elapsed - lab should become free automatically"
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    setAutoFreeTimer(interval);
  };

  // Function to cancel the waiting timer
  const cancelWaitTimer = () => {
    if (updateTimer) {
      clearTimeout(updateTimer);
      setUpdateTimer(null);
      setIsWaiting(false);
      setWaitTimeRemaining(0);
      console.log("⏹️ Timer cancelled by user");
    }
  };

  // Format time remaining as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // MQTT broker options
    const options = {
      keepalive: 60,
      clientId: "react_client_" + Math.random().toString(16).substr(2, 8),
      protocolId: "MQTT",
      protocolVersion: 4,
      clean: true,
      reconnectPeriod: 1000,
      connectTimeout: 30 * 1000,
      will: {
        topic: "WillMsg",
        payload: "Connection Closed abnormally..!",
        qos: 0,
        retain: false,
      },
    };

    // Try multiple brokers for better reliability
    const brokers = [
      "wss://broker.hivemq.com:8884/mqtt",
      "wss://mqtt.eclipseprojects.io:443/mqtt",
    ];

    let client;
    let brokerIndex = 0;

    const connectToBroker = () => {
      try {
        console.log(`🔄 Attempting to connect to: ${brokers[brokerIndex]}`);
        setConnectionStatus("connecting");

        client = mqtt.connect(brokers[brokerIndex], options);

        client.on("connect", () => {
          console.log("✅ Connected to MQTT broker");
          setConnectionStatus("connected");
          setClient(client);

          client.subscribe("lab/status", { qos: 1 }, (err) => {
            if (!err) {
              console.log("📡 Subscribed to lab/status");
              client.publish("lab/test", "React client connected", { qos: 0 });
            } else {
              console.error("❌ Failed to subscribe:", err);
            }
          });
        });

        client.on("message", (topic, message) => {
          if (topic === "lab/status") {
            const status = message.toString();
            console.log("📨 Received lab status:", status);
            updateLabStatus(status);
          }
        });

        client.on("error", (err) => {
          console.error("❌ MQTT Connection error:", err);
          setConnectionStatus("error");
        });

        client.on("offline", () => {
          console.log("🔌 MQTT Client offline");
          setConnectionStatus("offline");
        });

        client.on("reconnect", () => {
          console.log("🔄 MQTT Client reconnecting...");
          setConnectionStatus("reconnecting");
        });
      } catch (error) {
        console.error("❌ Failed to connect to broker:", error);
        brokerIndex = (brokerIndex + 1) % brokers.length;
        setTimeout(connectToBroker, 5000);
      }
    };

    connectToBroker();

    return () => {
      if (updateTimer) {
        clearTimeout(updateTimer);
      }
      if (autoFreeTimer) {
        clearInterval(autoFreeTimer);
      }
      if (client) {
        console.log("🔌 Disconnecting MQTT client");
        client.end();
      }
    };
  }, []);

  const facilities = [
    {
      title: "3D and Resin Printing",
      description:
        "Advanced 3D and resin printing technology for rapid prototyping and custom manufacturing",
      icon: <Printer className="w-12 h-12 text-yellow-400" />,
      image:
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop",
      color: "border-yellow-400",
    },
    {
      title: "Laser Cutting",
      description:
        "Precision laser cutting for materials like wood, acrylic, metal, and more",
      icon: <Zap className="w-12 h-12 text-red-400" />,
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
      color: "border-red-400",
    },
    {
      title: "Sublimation Workstation",
      description:
        "Professional sublimation printing for textiles, mugs, and custom products",
      icon: <Palette className="w-12 h-12 text-green-400" />,
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      color: "border-green-400",
    },
    {
      title: "Electronic Workstation",
      description:
        "Complete electronics lab with soldering stations, testing equipment, and components",
      icon: <CircuitBoard className="w-12 h-12 text-yellow-400" />,
      image:
        "https://images.unsplash.com/photo-1518893063132-36e46dbe2428?w=400&h=300&fit=crop",
      color: "border-yellow-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section with Parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Image (not background) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/idea.png"
            alt="AICTE IDEA Lab"
            className="max-w-[40%] h-auto object-contain"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Text content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">AICTE </span>
            <span className="text-blue-400">IDEA</span>
            <span className="text-blue-400">Lab</span>
          </h1>
          <h1 className="text-blue-600 text-4xl font-bold">FISAT</h1>
          <br></br>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Innovation Hub for Digital Fabrication and Prototyping
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center"></div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-20 bg-blue-600/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              OUR <span className="text-white">FACILITIES</span>
            </h2>
            <p className="text-xl text-grey max-w-3xl mx-auto">
              State-of-the-art equipment for innovation and manufacturing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className={`bg-gray-900 border-2 ${facility.color} hover:bg-gray-800 transition-all duration-300 group`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                </div>

                <div className="p-6">
                  <div className="flex items-center mb-4">
                    {facility.icon}
                    <h3 className="text-xl font-bold text-white ml-3">
                      {facility.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-4">
                    {facility.description}
                  </p>
                  <button className="text-yellow-400 font-semibold hover:text-white transition-colors duration-200 uppercase text-sm">
                    LEARN MORE →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}

      {/* Lab Status Section */}
      <section
        id="lab-status"
        className="py-20 bg-gray-900 border-t border-gray-800"
      >
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            LAB <span className="text-blue-600">STATUS</span>
          </h2>

          {/* Connection Status Indicator */}
          <div className="mb-4 flex justify-center items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                connectionStatus === "connected"
                  ? "bg-green-500 animate-pulse"
                  : connectionStatus === "connecting" ||
                    connectionStatus === "reconnecting"
                  ? "bg-yellow-500 animate-spin"
                  : "bg-red-500"
              }`}
            ></div>
            <span className="text-sm text-gray-400">
              {connectionStatus === "connected"
                ? "Connected to MQTT"
                : connectionStatus === "connecting"
                ? "Connecting..."
                : connectionStatus === "reconnecting"
                ? "Reconnecting..."
                : connectionStatus === "offline"
                ? "Offline"
                : "Connection Error"}
            </span>
          </div>

          <p className="text-xl mb-4">
            {isWaiting ? (
              <span className="text-yellow-400 font-semibold">
                🕐 Lab status changing... waiting {waitTimeRemaining}s before
                confirming
              </span>
            ) : labStatus === "occupied" ? (
              <span className="text-red-400 font-semibold">
                🔴 The lab is currently occupied
                {timeUntilFree > 0 && (
                  <span className="block text-sm text-gray-400 mt-2">
                    Auto-free in: {formatTime(timeUntilFree)}
                  </span>
                )}
              </span>
            ) : labStatus === "free" ? (
              <span className="text-green-400 font-semibold">
                🟢 The lab is free and available
              </span>
            ) : (
              <span className="text-yellow-400 font-semibold">
                🟡 Waiting for status data...
              </span>
            )}
          </p>

          {/* Show cancel button when waiting */}
          {isWaiting && (
            <div className="mb-4">
              <button
                onClick={cancelWaitTimer}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded text-sm transition-colors"
              >
                Cancel Wait Timer
              </button>
            </div>
          )}

          {/* Last Update Time */}
          {lastUpdate && (
            <p className="text-sm text-gray-500 mb-6">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {labStatus === "occupied" ? (
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 font-semibold uppercase rounded transition-colors cursor-not-allowed"
                disabled
              >
                Lab Currently Busy
              </button>
            ) : labStatus === "free" ? (
              <>
                <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 font-semibold uppercase rounded transition-colors">
                  Book Now
                </button>
                <button className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-3 font-semibold transition-colors duration-200 uppercase rounded">
                  Take Tour
                </button>
              </>
            ) : (
              <button
                className="bg-gray-500 text-gray-300 px-8 py-3 font-semibold uppercase rounded cursor-not-allowed"
                disabled
              >
                Status Unknown
              </button>
            )}
          </div>

          {/* Debug Section (remove in production) */}
          {process.env.NODE_ENV === "development" && (
            <div className="mt-8 p-4 bg-gray-800 rounded-lg text-left text-sm">
              <h4 className="text-white font-semibold mb-2">Debug Info:</h4>
              <p className="text-gray-300">Connection: {connectionStatus}</p>
              <p className="text-gray-300">Lab Status: {labStatus}</p>
              <p className="text-gray-300">
                Is Waiting: {isWaiting ? "Yes" : "No"}
              </p>
              <p className="text-gray-300">
                Wait Time Remaining: {waitTimeRemaining}s
              </p>
              <p className="text-gray-300">
                Auto-Free Timer:{" "}
                {timeUntilFree > 0
                  ? `${formatTime(timeUntilFree)}`
                  : "Not running"}
              </p>
              <p className="text-gray-300">
                Last Update: {lastUpdate ? lastUpdate.toISOString() : "None"}
              </p>
              <div className="mt-3">
                <button
                  onClick={testMQTT}
                  disabled={connectionStatus !== "connected"}
                  className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 text-white px-4 py-2 rounded text-sm transition-colors"
                >
                  {connectionStatus === "connected"
                    ? "Test MQTT (Toggle Status)"
                    : "MQTT Not Connected"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-white font-bold text-2xl mb-4">
                AICTE <span className="text-blue-400">IDEA</span>
                <span className="text-blue-400">Lab</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 text-red-400 uppercase">
                Contact
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-yellow-400 mr-3" />
                  <span className="text-gray-400">info@aicte-idealab.edu</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-400">+91 7736056803</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-red-400 mr-3" />
                  <span className="text-gray-400">FISAT </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-500 uppercase text-sm">
              © 2025 AICTE IDEALAB. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Idealab;
