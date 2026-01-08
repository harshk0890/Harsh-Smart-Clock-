import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* 🌈 Background themes */
const backgrounds = [
  { name: "Midnight", class: "from-gray-900 via-black to-gray-800" },
  { name: "Sunset", class: "from-orange-400 via-pink-500 to-red-500" },
  { name: "Ocean", class: "from-blue-400 via-cyan-500 to-teal-500" },
  { name: "Forest", class: "from-green-500 via-emerald-600 to-lime-500" },
  { name: "Royal", class: "from-indigo-600 via-purple-600 to-pink-600" },
];

/* 🌍 World clocks */
const worldClocks = [
  { city: "India", zone: "Asia/Kolkata" },
  { city: "New York", zone: "America/New_York" },
  { city: "London", zone: "Europe/London" },
  { city: "Tokyo", zone: "Asia/Tokyo" },
  { city: "Sydney", zone: "Australia/Sydney" },
  { city: "Canada (Toronto)", zone: "America/Toronto" },
];

const Clock = () => {
  const [time, setTime] = useState(new Date());
  const [bgIndex, setBgIndex] = useState(0);
  const [alarm, setAlarm] = useState({ hour: "", minute: "" });
  const [alarmOn, setAlarmOn] = useState(false);
  const [ringing, setRinging] = useState(false);

  const timezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone;

  /* ⏱ Main timer */
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  /* ⚡ Optimized local time */
  const localTime = useMemo(() => {
    return new Date(
      time.toLocaleString("en-US", { timeZone: timezone })
    );
  }, [time, timezone]);

  /* ⏰ Alarm logic */
  useEffect(() => {
    if (!alarmOn || alarm.hour === "" || alarm.minute === "") return;

    if (
      localTime.getHours() === Number(alarm.hour) &&
      localTime.getMinutes() === Number(alarm.minute) &&
      localTime.getSeconds() === 0
    ) {
      setRinging(true);
      setAlarmOn(false);
    }
  }, [localTime, alarm, alarmOn]);

  /* 🔔 Alarm sound */
  useEffect(() => {
    if (!ringing) return;
    const sound = new Audio(
      "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
    );
    sound.loop = true;
    sound.play();

    return () => {
      sound.pause();
      sound.currentTime = 0;
    };
  }, [ringing]);

  const format = (n) => (n < 10 ? `0${n}` : n);

  return (
    <>
      {/* 🌈 Moving Gradient */}
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className={`min-h-screen px-4 py-8 bg-gradient-to-br ${backgrounds[bgIndex].class} bg-[length:200%_200%]`}
      >
        {/* 🔔 Main Clock */}
        <div className="max-w-md mx-auto bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl text-center text-white">
          <h1 className="text-2xl font-bold mb-1">
            Smart Digital Clock
          </h1>
          <p className="text-xs opacity-70 mb-4">📍 {timezone}</p>

          {/* ⏱ Normal Digital Time */}
          <div className="flex justify-center items-end gap-2 font-mono text-6xl">
            <span>{format(localTime.getHours() % 12 || 12)}</span>
            <span>:</span>
            <span>{format(localTime.getMinutes())}</span>
            <span>:</span>
            <span className="text-5xl opacity-80 animate-pulse">
              {format(localTime.getSeconds())}
            </span>
            <span className="text-xl ml-2">
              {localTime.getHours() >= 12 ? "PM" : "AM"}
            </span>
          </div>

          <p className="mt-4 text-sm opacity-80">
            {localTime.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>

          {/* ⏰ Alarm */}
          <div className="mt-6 flex justify-center gap-2">
            <input
              type="number"
              placeholder="HH"
              min="0"
              max="23"
              value={alarm.hour}
              onChange={(e) =>
                setAlarm({ ...alarm, hour: e.target.value })
              }
              className="w-16 px-2 py-1 rounded text-black"
            />
            <input
              type="number"
              placeholder="MM"
              min="0"
              max="59"
              value={alarm.minute}
              onChange={(e) =>
                setAlarm({ ...alarm, minute: e.target.value })
              }
              className="w-16 px-2 py-1 rounded text-black"
            />
            <button
              onClick={() => setAlarmOn(!alarmOn)}
              className="px-4 py-1 rounded-full bg-indigo-600 hover:bg-indigo-700"
            >
              {alarmOn ? "Cancel" : "Set Alarm"}
            </button>
          </div>

          {/* 🎨 Background Switch */}
          <button
            onClick={() =>
              setBgIndex((i) => (i + 1) % backgrounds.length)
            }
            className="mt-5 px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-sm"
          >
            🎨 Change Background
          </button>
        </div>

        {/* 🌍 World Clock Grid */}
        <div className="max-w-5xl mx-auto mt-10 grid grid-cols-2 sm:grid-cols-5 gap-4 text-white">
          {worldClocks.map((c) => {
            const t = new Date(
              time.toLocaleString("en-US", { timeZone: c.zone })
            );
            return (
              <div
                key={c.city}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-center shadow-lg"
              >
                <h2 className="font-semibold">{c.city}</h2>
                <p className="mt-2 text-lg font-mono">
                  {format(t.getHours() % 12 || 12)}:
                  {format(t.getMinutes())}
                  <span className="text-sm ml-1">
                    {t.getHours() >= 12 ? "PM" : "AM"}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* 🔔 Animated Alarm Overlay */}
      <AnimatePresence>
        {ringing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 0.6 }}
              className="bg-white rounded-3xl p-8 text-center shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-3">
                ⏰ Alarm Ringing
              </h2>
              <button
                onClick={() => setRinging(false)}
                className="px-6 py-2 rounded-full bg-red-600 text-white hover:bg-red-700"
              >
                Stop Alarm
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Clock;
