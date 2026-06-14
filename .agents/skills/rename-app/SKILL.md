---
name: rename-app
description: Rename a React Native / Expo application including display name, package identifiers, bundle identifiers, and builder metadata.
disable-model-invocation: true
---

# Rename App Skill

This skill renames an Expo/React Native application consistently across the project.

## Input

```json
{
	"name": "**$ARGUMENTS**"
}
```

Where:

- `name` = Human-readable application name.

## Tasks

### 1. Generate naming variants

Given:

```
New App Name
```

Generate:

| Type            | Example                |
| --------------- | ---------------------- |
| Display Name    | New App Name           |
| Slug            | new-app-name           |
| Package Segment | newappname             |
| Android Package | com.company.newappname |
| iOS Bundle ID   | com.company.newappname |

If existing bundle/package identifiers are present, preserve the company prefix and only replace the application segment.

Example:

```
com.acme.oldapp
```

becomes

```
com.acme.newappname
```

---

### 2. Update Expo Config Files

Search and update:

- app.json
- app.config.js
- app.config.ts

Replace:

```json
{
	"name": "...",
	"slug": "..."
}
```

with values derived from the new app name.

Also update:

```json
{
	"expo": {
		"name": "...",
		"slug": "...",
		"scheme": "..."
	}
}
```

when present.

---

### 3. Update Package Metadata

Modify:

```
package.json
```

Update:

```json
{
	"name": "..."
}
```

Convert to kebab-case.

Example:

```json
{
	"name": "new-app-name"
}
```

---

### 4. Update Android Configuration

Search:

```
android/app/build.gradle
android/app/build.gradle.kts
android/app/src/main/AndroidManifest.xml
```

Update:

```gradle
applicationId
```

and any visible application labels:

```xml
android:label
```

If package declarations exist:

```xml
package="..."
```

update them as well.

---

### 5. Update iOS Configuration

Search:

```
ios/**/*.plist
ios/**/*.pbxproj
```

Update:

- CFBundleDisplayName
- CFBundleName
- PRODUCT_BUNDLE_IDENTIFIER

Preserve the organization prefix where possible.

---

### 6. Update EAS Configuration

Search:

```
eas.json
```

Update references to:

- project name
- build profile metadata
- scheme values

when applicable.

---

### 7. Update Deep Linking Schemes

Search project-wide for:

```json
"scheme"
```

and update to:

```
new-app-name
```

(kebab-case)

---

### 8. Update Builder Metadata

Search:

- README.md
- package.json
- app.json
- app.config.ts
- app.config.js
- eas.json

Update references to:

- app name
- project title
- display title

while preserving unrelated content.

---

### 9. Search Entire Repository

Perform a project-wide search for the previous app name.

Check:

- constants
- environment files
- documentation
- CI/CD files
- store configuration

Update only occurrences clearly referring to the application identity.

Do NOT modify:

- dependency names
- library imports
- npm package references
- third-party identifiers

unless they are application-specific.

---

### 10. Validation

After updates, verify:

- Expo config is valid.
- Android package names are valid.
- iOS bundle identifiers are valid.
- package.json parses correctly.
- slug is kebab-case.
- no old app name remains in configuration files.

Provide a summary:

```text
✓ App Name Updated
✓ Slug Updated
✓ Android Package Updated
✓ iOS Bundle Identifier Updated
✓ Builder Metadata Updated
✓ Validation Passed
```
