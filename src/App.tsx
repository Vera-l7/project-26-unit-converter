import { useState, useEffect, useCallback } from 'react'
import './App.css'

type Category = 'length' | 'weight' | 'temperature' | 'area' | 'volume' | 'speed' | 'time' | 'data'

interface Unit {
  name: string
  symbol: string
  toBase: number
}

interface UnitCategory {
  name: string
  icon: string
  units: Record<string, Unit>
  baseUnit: string
}

const unitCategories: Record<Category, UnitCategory> = {
  length: {
    name: '长度',
    icon: '📏',
    baseUnit: 'm',
    units: {
      'm': { name: '米', symbol: 'm', toBase: 1 },
      'km': { name: '千米', symbol: 'km', toBase: 1000 },
      'cm': { name: '厘米', symbol: 'cm', toBase: 0.01 },
      'mm': { name: '毫米', symbol: 'mm', toBase: 0.001 },
      'mi': { name: '英里', symbol: 'mi', toBase: 1609.344 },
      'yd': { name: '码', symbol: 'yd', toBase: 0.9144 },
      'ft': { name: '英尺', symbol: 'ft', toBase: 0.3048 },
      'in': { name: '英寸', symbol: 'in', toBase: 0.0254 },
      'nm': { name: '纳米', symbol: 'nm', toBase: 1e-9 },
      'um': { name: '微米', symbol: 'μm', toBase: 1e-6 },
    }
  },
  weight: {
    name: '重量',
    icon: '⚖️',
    baseUnit: 'kg',
    units: {
      'kg': { name: '千克', symbol: 'kg', toBase: 1 },
      'g': { name: '克', symbol: 'g', toBase: 0.001 },
      'mg': { name: '毫克', symbol: 'mg', toBase: 0.000001 },
      't': { name: '吨', symbol: 't', toBase: 1000 },
      'lb': { name: '磅', symbol: 'lb', toBase: 0.45359237 },
      'oz': { name: '盎司', symbol: 'oz', toBase: 0.02834952 },
      'ct': { name: '克拉', symbol: 'ct', toBase: 0.0002 },
      'jin': { name: '斤', symbol: '斤', toBase: 0.5 },
    }
  },
  temperature: {
    name: '温度',
    icon: '🌡️',
    baseUnit: 'c',
    units: {
      'c': { name: '摄氏度', symbol: '°C', toBase: 1 },
      'f': { name: '华氏度', symbol: '°F', toBase: 1 },
      'k': { name: '开尔文', symbol: 'K', toBase: 1 },
    }
  },
  area: {
    name: '面积',
    icon: '📐',
    baseUnit: 'm2',
    units: {
      'm2': { name: '平方米', symbol: 'm²', toBase: 1 },
      'km2': { name: '平方千米', symbol: 'km²', toBase: 1000000 },
      'cm2': { name: '平方厘米', symbol: 'cm²', toBase: 0.0001 },
      'ha': { name: '公顷', symbol: 'ha', toBase: 10000 },
      'mu': { name: '亩', symbol: '亩', toBase: 666.67 },
      'ac': { name: '英亩', symbol: 'ac', toBase: 4046.86 },
      'ft2': { name: '平方英尺', symbol: 'ft²', toBase: 0.092903 },
    }
  },
  volume: {
    name: '体积',
    icon: '💧',
    baseUnit: 'l',
    units: {
      'l': { name: '升', symbol: 'L', toBase: 1 },
      'ml': { name: '毫升', symbol: 'mL', toBase: 0.001 },
      'm3': { name: '立方米', symbol: 'm³', toBase: 1000 },
      'cm3': { name: '立方厘米', symbol: 'cm³', toBase: 0.001 },
      'gal': { name: '加仑', symbol: 'gal', toBase: 3.78541 },
      'qt': { name: '夸脱', symbol: 'qt', toBase: 0.946353 },
      'pt': { name: '品脱', symbol: 'pt', toBase: 0.473176 },
      'cup': { name: '杯', symbol: 'cup', toBase: 0.236588 },
      'floz': { name: '液盎司', symbol: 'fl oz', toBase: 0.0295735 },
    }
  },
  speed: {
    name: '速度',
    icon: '⚡',
    baseUnit: 'ms',
    units: {
      'ms': { name: '米/秒', symbol: 'm/s', toBase: 1 },
      'kmh': { name: '千米/时', symbol: 'km/h', toBase: 0.277778 },
      'mph': { name: '英里/时', symbol: 'mph', toBase: 0.44704 },
      'kn': { name: '节', symbol: 'kn', toBase: 0.514444 },
      'fts': { name: '英尺/秒', symbol: 'ft/s', toBase: 0.3048 },
      'mach': { name: '马赫', symbol: 'Mach', toBase: 340.3 },
    }
  },
  time: {
    name: '时间',
    icon: '⏰',
    baseUnit: 's',
    units: {
      's': { name: '秒', symbol: 's', toBase: 1 },
      'min': { name: '分钟', symbol: 'min', toBase: 60 },
      'h': { name: '小时', symbol: 'h', toBase: 3600 },
      'd': { name: '天', symbol: 'd', toBase: 86400 },
      'wk': { name: '周', symbol: 'wk', toBase: 604800 },
      'mo': { name: '月', symbol: 'mo', toBase: 2592000 },
      'y': { name: '年', symbol: 'y', toBase: 31536000 },
      'ms': { name: '毫秒', symbol: 'ms', toBase: 0.001 },
    }
  },
  data: {
    name: '数据',
    icon: '💾',
    baseUnit: 'b',
    units: {
      'b': { name: '字节', symbol: 'B', toBase: 1 },
      'kb': { name: '千字节', symbol: 'KB', toBase: 1024 },
      'mb': { name: '兆字节', symbol: 'MB', toBase: 1048576 },
      'gb': { name: '吉字节', symbol: 'GB', toBase: 1073741824 },
      'tb': { name: '太字节', symbol: 'TB', toBase: 1099511627776 },
      'pb': { name: '拍字节', symbol: 'PB', toBase: 1125899906842624 },
      'bit': { name: '比特', symbol: 'bit', toBase: 0.125 },
    }
  },
}

function App() {
  const [category, setCategory] = useState<Category>('length')
  const [fromUnit, setFromUnit] = useState('')
  const [toUnit, setToUnit] = useState('')
  const [inputValue, setInputValue] = useState('1')
  const [result, setResult] = useState('')
  const [history, setHistory] = useState<string[]>([])

  const convert = useCallback(() => {
    const value = parseFloat(inputValue)
    if (isNaN(value)) {
      setResult('')
      return
    }

    const cat = unitCategories[category]
    let converted: number

    if (category === 'temperature') {
      // Special handling for temperature
      let celsius: number
      switch (fromUnit) {
        case 'c': celsius = value; break
        case 'f': celsius = (value - 32) * 5 / 9; break
        case 'k': celsius = value - 273.15; break
        default: celsius = value
      }
      switch (toUnit) {
        case 'c': converted = celsius; break
        case 'f': converted = celsius * 9 / 5 + 32; break
        case 'k': converted = celsius + 273.15; break
        default: converted = celsius
      }
    } else {
      // Standard conversion
      const fromFactor = cat.units[fromUnit]?.toBase || 1
      const toFactor = cat.units[toUnit]?.toBase || 1
      const baseValue = value * fromFactor
      converted = baseValue / toFactor
    }

    // Format result
    let formatted: string
    if (converted === 0) {
      formatted = '0'
    } else if (Math.abs(converted) < 0.000001 || Math.abs(converted) > 1000000) {
      formatted = converted.toExponential(6)
    } else {
      formatted = parseFloat(converted.toFixed(6)).toString()
    }

    setResult(formatted)

    // Add to history
    const fromSymbol = cat.units[fromUnit]?.symbol || fromUnit
    const toSymbol = cat.units[toUnit]?.symbol || toUnit
    const historyItem = `${value} ${fromSymbol} = ${formatted} ${toSymbol}`
    setHistory(prev => [historyItem, ...prev].slice(0, 10))
  }, [category, fromUnit, toUnit, inputValue])

  useEffect(() => {
    const cat = unitCategories[category]
    const units = Object.keys(cat.units)
    setFromUnit(units[0])
    setToUnit(units[1] || units[0])
  }, [category])

  useEffect(() => {
    convert()
  }, [convert])

  const swapUnits = () => {
    setFromUnit(toUnit)
    setToUnit(fromUnit)
  }

  const clearHistory = () => {
    setHistory([])
  }

  const copyResult = () => {
    if (result) {
      navigator.clipboard.writeText(result)
      alert('结果已复制到剪贴板')
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🔄 单位转换器</h1>
        <p className="subtitle">快速、准确的单位换算工具</p>
      </header>

      <div className="category-tabs">
        {(Object.keys(unitCategories) as Category[]).map(cat => (
          <button
            key={cat}
            className={`category-tab ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            <span className="tab-icon">{unitCategories[cat].icon}</span>
            <span className="tab-label">{unitCategories[cat].name}</span>
          </button>
        ))}
      </div>

      <div className="converter-card">
        <div className="input-section">
          <div className="input-group">
            <label>输入值</label>
            <input
              type="number"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="输入数值"
            />
          </div>
          <div className="unit-select-group">
            <label>从</label>
            <select value={fromUnit} onChange={e => setFromUnit(e.target.value)}>
              {Object.entries(unitCategories[category].units).map(([key, unit]) => (
                <option key={key} value={key}>
                  {unit.name} ({unit.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="swap-btn" onClick={swapUnits} title="交换单位">
          ⇄
        </button>

        <div className="output-section">
          <div className="result-display">
            <label>结果</label>
            <div className="result-value" onClick={copyResult}>
              {result || '-'}
            </div>
          </div>
          <div className="unit-select-group">
            <label>到</label>
            <select value={toUnit} onChange={e => setToUnit(e.target.value)}>
              {Object.entries(unitCategories[category].units).map(([key, unit]) => (
                <option key={key} value={key}>
                  {unit.name} ({unit.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="quick-conversions">
        <h3>常用换算</h3>
        <div className="quick-grid">
          {Object.entries(unitCategories[category].units)
            .filter(([key]) => key !== fromUnit)
            .slice(0, 4)
            .map(([key, unit]) => {
              const value = parseFloat(inputValue) || 0
              let converted: number
              
              if (category === 'temperature') {
                let celsius: number
                switch (fromUnit) {
                  case 'c': celsius = value; break
                  case 'f': celsius = (value - 32) * 5 / 9; break
                  case 'k': celsius = value - 273.15; break
                  default: celsius = value
                }
                switch (key) {
                  case 'c': converted = celsius; break
                  case 'f': converted = celsius * 9 / 5 + 32; break
                  case 'k': converted = celsius + 273.15; break
                  default: converted = celsius
                }
              } else {
                const fromFactor = unitCategories[category].units[fromUnit]?.toBase || 1
                const toFactor = unit.toBase
                converted = (value * fromFactor) / toFactor
              }
              
              let formatted: string
              if (converted === 0) formatted = '0'
              else if (Math.abs(converted) < 0.0001) formatted = converted.toExponential(3)
              else formatted = parseFloat(converted.toFixed(4)).toString()
              
              return (
                <div key={key} className="quick-item">
                  <span className="quick-value">{formatted}</span>
                  <span className="quick-unit">{unit.symbol}</span>
                </div>
              )
            })}
        </div>
      </div>

      {history.length > 0 && (
        <div className="history-section">
          <div className="history-header">
            <h3>转换历史</h3>
            <button className="clear-btn" onClick={clearHistory}>清空</button>
          </div>
          <div className="history-list">
            {history.map((item, index) => (
              <div key={index} className="history-item">
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="formula-section">
        <h3>📖 换算公式</h3>
        <div className="formula-content">
          {category === 'temperature' ? (
            <ul>
              <li>摄氏度 → 华氏度: °F = °C × 9/5 + 32</li>
              <li>华氏度 → 摄氏度: °C = (°F - 32) × 5/9</li>
              <li>摄氏度 → 开尔文: K = °C + 273.15</li>
            </ul>
          ) : (
            <p>
              1 {unitCategories[category].units[fromUnit]?.name} = {' '}
              {(unitCategories[category].units[fromUnit]?.toBase / unitCategories[category].units[toUnit]?.toBase).toExponential(4)} {' '}
              {unitCategories[category].units[toUnit]?.name}
            </p>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>单位转换器 v1.0 | 精准换算，便捷生活</p>
      </footer>
    </div>
  )
}

export default App
