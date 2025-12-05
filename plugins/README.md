# Network Security Config Plugin

## Overview

This plugin configures Android's Network Security Configuration for the Expo app, replacing the deprecated `networkSecurityConfig` property in `app.json` (Expo SDK 54+).

---

## Migration: Old vs New Mechanism

### ❌ Old Mechanism (Deprecated - Pre-SDK 54)

Previously, network security config was set directly in `app.json`:

```json
{
	"expo": {
		"android": {
			"networkSecurityConfig": "@xml/network_security_config"
		}
	}
}
```

**Problems:**

- Deprecated in Expo SDK 54
- Direct manifest modification
- Not integrated with Expo's build system
- Required manual configuration

---

### ✅ New Mechanism (SDK 54+)

Now uses **Expo Config Plugin** approach:

#### 1. Plugin File

**Location:** [plugins/withNetworkSecurityConfig.ts](file:///Users/peterkamau/projects/leofresh_expo/plugins/withNetworkSecurityConfig.ts)

```typescript
import {
	ConfigPlugin,
	withAndroidManifest,
	AndroidConfig,
} from "@expo/config-plugins";

const withNetworkSecurityConfig: ConfigPlugin = (config) => {
	return withAndroidManifest(config, async (config) => {
		const androidManifest = config.modResults;
		const mainApplication =
			AndroidConfig.Manifest.getMainApplicationOrThrow(androidManifest);

		if (!mainApplication.$) {
			mainApplication.$ = {};
		}

		mainApplication.$["android:networkSecurityConfig"] =
			"@xml/network_security_config";

		return config;
	});
};

export default withNetworkSecurityConfig;
```

#### 2. App Configuration

**Location:** [app.json](file:///Users/peterkamau/projects/leofresh_expo/app.json)

```json
{
	"expo": {
		"plugins": ["./plugins/withNetworkSecurityConfig"]
	}
}
```

#### 3. Network Security XML (Unchanged)

**Location:** `android/app/src/main/res/xml/network_security_config.xml`

Your existing network security configuration remains the same:

- Domain configurations
- SSL/TLS settings
- Certificate trust anchors
- Cleartext traffic permissions

---

## How It Works

```
┌─────────────────┐
│   app.json      │
│   plugins: [    │
│     "./plugins/ │
│     withNetwork │
│     SecurityCon │
│     fig"        │
│   ]             │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ expo prebuild   │
│ Executes plugin │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Plugin modifies │
│ AndroidManifest │
│ .xml            │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Adds attribute: │
│ android:network │
│ SecurityConfig= │
│ "@xml/network_  │
│ security_config"│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ App uses        │
│ network_        │
│ security_       │
│ config.xml      │
└─────────────────┘
```

---

## Benefits of New Approach

| Feature                  | Old (app.json) | New (Plugin)     |
| ------------------------ | -------------- | ---------------- |
| **SDK Compatibility**    | ❌ Deprecated  | ✅ SDK 54+       |
| **Integration**          | Manual         | Automated        |
| **Maintainability**      | Low            | High             |
| **Version Control**      | Limited        | Full             |
| **Prebuild Integration** | No             | Yes              |
| **Type Safety**          | No             | Yes (TypeScript) |

---

## Usage

### Development

```bash
# Clean and rebuild with plugin
npx expo prebuild --clean

# Run on Android
npx expo run:android
```

### Production

```bash
# Build with EAS
eas build --platform android --profile production
```

The plugin automatically applies during the build process.

---

## Plugin Documentation

### Parameters

The plugin accepts the standard Expo config object and returns the modified config.

### What It Does

1. **Receives** the Expo config during prebuild
2. **Modifies** the Android manifest
3. **Adds** `android:networkSecurityConfig` attribute to `<application>` tag
4. **Points** to the XML file at `@xml/network_security_config`
5. **Returns** the modified config

### Type Safety

Written in TypeScript with proper types from `@expo/config-plugins`:

- `ConfigPlugin` - Main plugin type
- `withAndroidManifest` - Manifest modifier
- `AndroidConfig.Manifest` - Manifest utilities

---

## Network Security Config File

Your existing `network_security_config.xml` remains unchanged and contains:

### Base Configuration

```xml
<base-config cleartextTrafficPermitted="true">
  <trust-anchors>
    <certificates src="system" />
    <certificates src="user" />
    <certificates src="@raw/google_cert" />
  </trust-anchors>
</base-config>
```

### Domain-Specific Config

```xml
<domain-config cleartextTrafficPermitted="true">
  <domain includeSubdomains="true">test.leofresh.co.ke</domain>
  <domain includeSubdomains="true">app.leofresh.co.ke</domain>
  <!-- Your other domains -->
</domain-config>
```

---

## Troubleshooting

### Plugin Not Applied

**Symptom:** Network requests fail after upgrade

**Solution:**

```bash
npx expo prebuild --clean
```

### Manifest Not Updated

**Symptom:** `android:networkSecurityConfig` not in manifest

**Solution:**

1. Check plugin is in `app.json` plugins array
2. Ensure plugin file exists at correct path
3. Run `npx expo prebuild --clean`

### TypeScript Errors

**Symptom:** Plugin file shows type errors

**Solution:**

```bash
pnpm add -D @expo/config-plugins
```

---

## Migration Checklist

- [x] Create `plugins/withNetworkSecurityConfig.ts`
- [x] Add plugin to `app.json` plugins array
- [x] Remove deprecated `networkSecurityConfig` from `app.json`
- [x] Convert plugin to TypeScript
- [x] Add comprehensive documentation
- [ ] Run `npx expo prebuild --clean`
- [ ] Test app build
- [ ] Verify network requests work

---

## References

- [Expo Config Plugins](https://docs.expo.dev/config-plugins/introduction/)
- [Android Network Security Config](https://developer.android.com/training/articles/security-config)
- [Expo SDK 54 Changelog](https://expo.dev/changelog/2024/11-12-sdk-54)
