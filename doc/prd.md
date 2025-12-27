# Product Requirements Document (PRD)
## Project Name: DC2 Gatepass Guard App

### 1. Overview
The DC2 Gatepass Guard App is a mobile application designed for security personnel at residential or commercial complexes. It serves as the primary tool for managing visitor entry and exit, conducting security checks, and maintaining a digital log of all movements at the gate.

### 2. Objectives
- **Digitalize Guard Operations**: Replace paper logs with a digital system.
- **Speed Up Entry**: Reduce wait times using QR code scanning.
- **Enhance Security**: Provide real-time verification of visitors and keep accurate logs.
- **Simplicity**: Ensure the app is easy to use for guards with varying levels of technical literacy.

### 3. Target Audience
- Security Guards (Primary Users)
- Security Supervisors (Admin view)

### 4. Key Features (MVP)

#### 4.1 Authentication
- **Guard Login**: Secure login for guards to access the system (Username/Password or PIN).
- **Session Management**: Auto-logout after inactivity (optional) or persistent session for shift duration.

#### 4.2 QR Code Verification (Check-in/Check-out)
- **Scanner Interface**: Built-in camera view to scan visitor QR codes.
- **Validation**:
  - Decode QR token.
  - Query backend to verify validity (Is it for today? Is it already used? Is it revoked?).
- **Action**:
  - **Check-In**: If valid and status is 'Expected', mark as 'Checked In'.
  - **Check-Out**: If status is 'Checked In', mark as 'Checked Out'.
- **Feedback**:
  - **Success**: Green screen/sound, showing Visitor Name, Vehicle Number, and Unit.
  - **Error**: Red screen/buzzer, showing reason (Expired, Invalid, Wrong Gate).

#### 4.3 Manual Visitor Registration
- **Scenario**: Walk-in visitors or visitors without a pre-generated QR code.
- **Input Fields**:
  - Visitor Name
  - ID/Passport Number
  - Mobile Number
  - Vehicle Plate Number
  - Target Unit/Resident
  - Purpose of Visit (Delivery, Contractor, Guest, etc.)
- **Photo Capture**: Capture photo of Visitor and/or ID and/or Vehicle.
- **Approval**: Optional step (Call resident or immediate auto-approve based on rules).

#### 4.4 Visitor List & Logs
- **Active Visitors**: View list of visitors currently inside the premise.
- **History**: View recent check-in/check-out logs.
- **Search**: Search by Name, Vehicle Plate, or Unit Number.
- **Detail View**: Tap on a record to see full details (Time in, Expected Out, etc.).

### 5. Suggested Improvements for MVP
1.  **Photo Verification**:
    *   *Why*: Enhances security trails.
    *   *Feature*: Require a photo of the vehicle plate or visitor face during Manual Registration and optionally during QR Check-in for audit trails.
2.  **Dashboard / Stats**:
    *   *Why*: Quick situational awareness.
    *   *Feature*: Simple counter at top of screen: "Visitors Inside: 12", "Expected Today: 5".
3.  **Resident Lookup**:
    *   *Why*: Ensure visitors are going to valid units.
    *   *Feature*: when manually registering, select Block/Unit from a dropdown or search to validate destination.
4.  **Offline Tolerance**:
    *   *Why*: Guard houses often have poor Wi-Fi.
    *   *Feature*: Queue entry/exit requests if offline and sync when online. (Low priority for V1, but important).
5.  **Multi-Language Support**:
    *   *Why*: Guards may be foreign workers.
    *   *Feature*: Toggle between English and local languages (e.g., Malay, Nepali).

### 6. Technical Stack
- **Frontend**: React Native with Expo (Managed Workflow)
- **Navigation**: Expo Router
- **UI Framework**: React Native Paper or Tamagui or custom styles (User to decide, recommending a simple UI kit like `react-native-paper` or `tamagui` for speed).
- **Camera/Scanning**: `expo-camera`, `expo-barcode-scanner`.
- **Backend API**: Existing DC2 Gatepass Backend.

### 7. User Flows

#### Flow 1: QR Check-in
1. Guard opens app -> Tabs to "Scan".
2. Camera opens.
3. Guard points at Visitor's QR.
4. App verifies.
5. Success Screen -> "Allowed: John Doe to Unit A-10-2".
6. Guard allows entry.

#### Flow 2: Manual Check-in
1. Guard tabs to "Register".
2. Enters Visitor Details (Name, Phone, Plate #).
3. Selects Unit.
4. Takes Photo (optional).
5. Taps "Check In".
6. System records entry.

### 8. Success Metrics
- Reduction in check-in time per visitor (Target: < 10 seconds for QR).
- 100% of non-resident entries captured digitally.
