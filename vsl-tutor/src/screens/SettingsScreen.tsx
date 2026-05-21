import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSettings } from '@/store/settingsStore'
import { ParentGate } from '@/components/ParentGate'

export function SettingsScreen() {
  const navigate = useNavigate()
  const [settings, update] = useSettings()
  const [gateOpen, setGateOpen] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  function handleSettingsAccess() {
    if (unlocked) return
    setGateOpen(true)
  }

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col py-8 px-4 gap-6 max-w-md mx-auto">
      <div className="flex items-center gap-3">
        <button
          className="text-2xl p-2 rounded-full bg-white shadow"
          onClick={() => navigate('/')}
          aria-label="Back"
        >
          ←
        </button>
        <h1 className="text-2xl font-rounded font-black text-gray-800">Settings</h1>
      </div>

      {!unlocked ? (
        <div className="flex flex-col items-center gap-4 mt-12">
          <p className="text-gray-500 font-rounded text-center">
            This section is for parents only.
          </p>
          <button
            className="bg-brand-500 text-white font-rounded font-bold py-3 px-8 rounded-2xl text-lg"
            onClick={handleSettingsAccess}
          >
            Parent Access
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-3xl p-5 shadow flex items-center justify-between">
            <div>
              <p className="font-rounded font-bold text-gray-800">Dialect</p>
              <p className="text-sm text-gray-400 font-rounded">Southern (default) or Northern</p>
            </div>
            <select
              className="font-rounded border-2 border-gray-200 rounded-xl p-2"
              value={settings.dialect}
              onChange={e => update({ dialect: e.target.value as 'southern' | 'northern' })}
            >
              <option value="southern">Southern (Nam)</option>
              <option value="northern">Northern (Bắc)</option>
            </select>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow flex items-center justify-between">
            <div>
              <p className="font-rounded font-bold text-gray-800">Sound</p>
            </div>
            <button
              className={`w-14 h-7 rounded-full transition-colors ${settings.soundEnabled ? 'bg-brand-500' : 'bg-gray-300'}`}
              onClick={() => update({ soundEnabled: !settings.soundEnabled })}
              role="switch"
              aria-checked={settings.soundEnabled}
            >
              <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform mx-0.5 ${settings.soundEnabled ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow">
            <p className="font-rounded font-bold text-gray-800 mb-2">Privacy</p>
            <a
              href="/privacy.html"
              className="text-brand-500 font-rounded text-sm underline"
            >
              View Privacy Policy
            </a>
          </div>
        </div>
      )}

      {gateOpen && (
        <ParentGate
          onPass={() => { setUnlocked(true); setGateOpen(false) }}
          onCancel={() => setGateOpen(false)}
        />
      )}
    </div>
  )
}
