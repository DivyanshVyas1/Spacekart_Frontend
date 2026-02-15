/**
 * FILE OVERVIEW
 * -------------
 * Multi-step wizard for creating and editing a space listing.
 *
 * RESPONSIBILITIES:
 * - Present a user-friendly, sectioned form that collects:
 *   - Basic details (title, type, description).
 *   - Address and physical characteristics.
 *   - Photos (street view and space photos).
 *   - Availability and booking rules.
 *   - Pricing (what the customer pays and automatically derived host earnings).
 * - Map the rich UI-centric `formData` into the compact backend schema
 *   understood by the Space API via `mapFormDataToBackend`.
 * - Work in two modes:
 *   - Create mode: starting from empty defaults.
 *   - Edit mode: pre-filling from an existing space (`initialData` or `selectedSpace`).
 *
 * IMPORTANT IMPLEMENTATION DETAILS:
 * - Uses `dataLoaded` flag to avoid refilling the form multiple times (prevents infinite loops).
 * - Computes `earning` as 90% of `customerPays` and keeps it in sync for display-only.
 * - `confirmPublish` decides whether to call `createSpace` or `updateSpace` based on `isEditMode`.
 */

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSpace } from "../../context/SpaceContext";
import Button from "../../components/Button";
import "./CreateSpace.css";

const CreateSpace = ({ initialData = null, isEditMode = false }) => {
  const navigate = useNavigate();
  const { id: spaceId } = useParams();
  const { createSpace, updateSpace, selectedSpace, fetchSpaceById, loading } =
    useSpace();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPublishModal, setShowPublishModal] = useState(false);

  // Initialize form data - use initialData if editing, otherwise defaults
  const getInitialFormData = () => {
    const data = initialData || selectedSpace;
    if (data && isEditMode) {
      const baseCustomerPays = data.pricing?.monthly || 60;
      return {
        title: data.title || "",
        name: "",
        phone: "",
        phoneVerificationCode: "",
        email: "",
        emailVerificationCode: "",
        state: data.address?.state || "",
        pincode: data.address?.pincode || "",
        city: data.address?.city || "",
        houseNo: "",
        roadName: data.address?.street || "",
        spaceType: data.type || "",
        floor: "",
        features: Array.isArray(data.features)
          ? data.features.join(", ")
          : data.features || "",
        measurements: "",
        garageCount: 1,
        anotherGarage: 0,
        streetViewPhotos: [],
        spacePhotos: data.photos || [],
        description: data.description || "",
        accessTime: "",
        accessMethod: "",
        spaceFeatures: "",
        ownItems: "no",
        multipleCustomers: "no",
        separationMethod: "",
        shortestBooking: data.availability?.minBookingPeriod?.toString() || "",
        noticePeriod: "",
        instantBook: data.availability?.instantBook || false,
        unavailableDates: [],
        customerPays: baseCustomerPays,
        earning: Math.round(baseCustomerPays * 0.9),
        keyDeposit: data.pricing?.deposit || 20,
      };
    }
    return {
      title: "",
      name: "",
      phone: "",
      phoneVerificationCode: "",
      email: "",
      emailVerificationCode: "",
      state: "",
      pincode: "",
      city: "",
      houseNo: "",
      roadName: "",
      spaceType: "",
      floor: "",
      features: "",
      measurements: "",
      garageCount: 1,
      anotherGarage: 0,
      streetViewPhotos: [],
      spacePhotos: [],
      description: "",
      accessTime: "",
      accessMethod: "",
      spaceFeatures: "",
      ownItems: "no",
      multipleCustomers: "no",
      separationMethod: "",
      shortestBooking: "",
      noticePeriod: "",
      instantBook: false,
      unavailableDates: [],
      customerPays: 60,
      earning: Math.round(60 * 0.9),
      keyDeposit: 20,
    };
  };

  const [formData, setFormData] = useState(() => getInitialFormData());
  const [dataLoaded, setDataLoaded] = useState(false);

  // Only fetch if we have spaceId but no initialData (direct navigation to edit)
  // If initialData is provided (from EditSpace), use that instead and don't fetch
  useEffect(() => {
    if (spaceId && !initialData && !selectedSpace) {
      fetchSpaceById(spaceId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spaceId]); // Only depend on spaceId, run once

  // Update form data once when we get space data
  // Prefer initialData (from EditSpace) over selectedSpace (from direct URL navigation)
  useEffect(() => {
    const data = initialData || selectedSpace;
    if (data && isEditMode && !dataLoaded && data._id) {
      const baseCustomerPays = data.pricing?.monthly || 60;
      // Only populate once when data is first available and has an ID
      setFormData({
        title: data.title || "",
        name: "",
        phone: "",
        phoneVerificationCode: "",
        email: "",
        emailVerificationCode: "",
        state: data.address?.state || "",
        pincode: data.address?.pincode || "",
        city: data.address?.city || "",
        houseNo: "",
        roadName: data.address?.street || "",
        spaceType: data.type || "",
        floor: "",
        features: Array.isArray(data.features)
          ? data.features.join(", ")
          : data.features || "",
        measurements: "",
        garageCount: 1,
        anotherGarage: 0,
        streetViewPhotos: [],
        spacePhotos: data.photos || [],
        description: data.description || "",
        accessTime: "",
        accessMethod: "",
        spaceFeatures: "",
        ownItems: "no",
        multipleCustomers: "no",
        separationMethod: "",
        shortestBooking: data.availability?.minBookingPeriod?.toString() || "",
        noticePeriod: "",
        instantBook: data.availability?.instantBook || false,
        unavailableDates: [],
        customerPays: baseCustomerPays,
        earning: Math.round(baseCustomerPays * 0.9),
        keyDeposit: data.pricing?.deposit || 20,
      });
      setDataLoaded(true);
    }
  }, [initialData, selectedSpace, isEditMode, dataLoaded]);

  const [expandedSections, setExpandedSections] = useState({
    contactDetails: false,
    address: false,
    type: false,
    title: false,
    measurements: false,
    streetView: false,
    photos: false,
    description: false,
    access: false,
    rentalDetails: false,
    calendar: false,
    pricing: false,
    deposit: false,
  });

  const toggleSection = (section) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section],
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      handlePublish();
    }
  };

  const handlePublish = async () => {
    setShowPublishModal(true);
  };

  const mapFormDataToBackend = () => {
    return {
      title: formData.title,
      type: formData.spaceType,
      description: formData.description,
      address: {
        state: formData.state,
        city: formData.city,
        pincode: formData.pincode,
        street: formData.roadName,
      },
      features: formData.features
        ? formData.features
            .split(",")
            .map((f) => f.trim())
            .filter((f) => f)
        : [],
      photos: formData.spacePhotos,
      pricing: {
        monthly: formData.customerPays,
        daily: Math.round(formData.customerPays / 30),
        hourly: Math.round(formData.customerPays / (30 * 24)),
        deposit: formData.keyDeposit,
      },
      availability: {
        instantBook: formData.instantBook,
        minBookingPeriod: formData.shortestBooking
          ? parseInt(formData.shortestBooking)
          : undefined,
      },
    };
  };

  const confirmPublish = async () => {
    setShowPublishModal(false);
    const spaceData = mapFormDataToBackend();

    if (isEditMode && (spaceId || initialData?._id)) {
      const id = spaceId || initialData._id;
      const result = await updateSpace(id, spaceData);
      if (result.success) {
        navigate("/hosting");
      }
    } else {
      const result = await createSpace(spaceData);
      if (result.success) {
        navigate("/hosting");
      }
    }
  };

  const steps = [
    { number: 1, label: "Basics" },
    { number: 2, label: "The Space" },
    { number: 3, label: "Availability" },
    { number: 4, label: "Earning" },
  ];

  if (loading)
    return (
      <p style={{ textAlign: "center", padding: "2rem" }}>
        {isEditMode ? "Loading space..." : "Creating space..."}
      </p>
    );

  const handleStreetViewUrlAdd = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      setFormData((prev) => ({
        ...prev,
        streetViewPhotos: [...prev.streetViewPhotos, e.target.value.trim()],
      }));
      e.target.value = "";
    }
  };

  const handleSpacePhotoUrlAdd = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      setFormData((prev) => ({
        ...prev,
        spacePhotos: [...prev.spacePhotos, e.target.value.trim()],
      }));
      e.target.value = "";
    }
  };

  const handleRemovePhoto = (index) => {
    setFormData((prev) => ({
      ...prev,
      spacePhotos: prev.spacePhotos.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="create-space">
      <div className="create-space-header">
        <h1>
          {isEditMode
            ? "Edit Your Space"
            : "Become a Host in some simple steps:"}
        </h1>
      </div>

      <div className="create-space-progress">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`progress-step ${currentStep === step.number ? "active" : ""} ${
              currentStep > step.number ? "completed" : ""
            }`}
          >
            <div className="progress-step-number">{step.number}</div>
            <div className="progress-step-label">{step.label}</div>
          </div>
        ))}
      </div>

      <div className="create-space-content">
        {/* Step 1: Basics */}
        {currentStep === 1 && (
          <div className="create-space-step">
            <div
              className={`collapsible-section ${expandedSections.title ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("title")}
              >
                <span>Space Title</span>
                <span>{expandedSections.title ? "▼" : "▶"}</span>
              </div>
              {expandedSections.title && (
                <div className="section-content">
                  <label>Give your space a title</label>
                  <input
                    name="title"
                    placeholder="e.g., Cozy Storage Unit in Downtown"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                  <p className="textarea-hint">
                    A catchy title helps renters find your space
                  </p>
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.contactDetails ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("contactDetails")}
              >
                <span>Contact details</span>
                <span>{expandedSections.contactDetails ? "▼" : "▶"}</span>
              </div>
              {expandedSections.contactDetails && (
                <div className="section-content">
                  <label>Name</label>
                  <input
                    name="name"
                    placeholder="Write your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <label>Phone number</label>
                  <input
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <label>Verification code</label>
                  <input
                    name="phoneVerificationCode"
                    placeholder="XXXX"
                    value={formData.phoneVerificationCode}
                    onChange={handleChange}
                  />
                  <label>Email address</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <label>Verification code</label>
                  <input
                    name="emailVerificationCode"
                    placeholder="XXXX"
                    value={formData.emailVerificationCode}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.address ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("address")}
              >
                <span>Address</span>
                <span>{expandedSections.address ? "▼" : "▶"}</span>
              </div>
              {expandedSections.address && (
                <div className="section-content">
                  <label>State</label>
                  <input
                    name="state"
                    placeholder="Select your state"
                    value={formData.state}
                    onChange={handleChange}
                  />
                  <label>Pincode</label>
                  <input
                    name="pincode"
                    placeholder="000000"
                    value={formData.pincode}
                    onChange={handleChange}
                  />
                  <label>City/Town</label>
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />
                  <label>House No., Building name</label>
                  <input
                    name="houseNo"
                    placeholder="ABCD"
                    value={formData.houseNo}
                    onChange={handleChange}
                  />
                  <label>Road name, Area, Colony</label>
                  <input
                    name="roadName"
                    placeholder="EDG"
                    value={formData.roadName}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.type ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("type")}
              >
                <span>Type</span>
                <span>{expandedSections.type ? "▼" : "▶"}</span>
              </div>
              {expandedSections.type && (
                <div className="section-content">
                  <label>What type of space do you have?</label>
                  <select
                    name="spaceType"
                    value={formData.spaceType}
                    onChange={handleChange}
                  >
                    <option value="">Select space type</option>
                    <option value="storage">Storage</option>
                    <option value="parking">Parking</option>
                  </select>
                  <label>What floor is the space on?</label>
                  <input
                    name="floor"
                    placeholder="Select Floor"
                    value={formData.floor}
                    onChange={handleChange}
                  />
                  <label>What feature does the space have?</label>
                  <input
                    name="features"
                    placeholder="e.g., Climate controlled, Security cameras, 24/7 access"
                    value={formData.features}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 2: The Space */}
        {currentStep === 2 && (
          <div className="create-space-step">
            <div
              className={`collapsible-section ${expandedSections.measurements ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("measurements")}
              >
                <span>Measurements</span>
                <span>{expandedSections.measurements ? "▼" : "▶"}</span>
              </div>
              {expandedSections.measurements && (
                <div className="section-content">
                  <label>How big is your space?</label>
                  <input
                    name="measurements"
                    placeholder="Select space size"
                    value={formData.measurements}
                    onChange={handleChange}
                  />
                  <div className="counter-input">
                    <label>How many garages of this type do you have?</label>
                    <div className="counter-controls">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            garageCount: Math.max(0, formData.garageCount - 1),
                          })
                        }
                      >
                        -
                      </button>
                      <span>{formData.garageCount}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            garageCount: formData.garageCount + 1,
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.streetView ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("streetView")}
              >
                <span>Street View</span>
                <span>{expandedSections.streetView ? "▼" : "▶"}</span>
              </div>
              {expandedSections.streetView && (
                <div className="section-content">
                  <p>Paste Street View Image URL & press Enter</p>
                  <input
                    type="text"
                    placeholder="Paste image URL and press Enter"
                    onKeyDown={handleStreetViewUrlAdd}
                  />

                  {formData.streetViewPhotos.map((url, i) => (
                    <p key={i} className="url-preview">
                      {url}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.photos ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("photos")}
              >
                <span>Photos</span>
                <span>{expandedSections.photos ? "▼" : "▶"}</span>
              </div>
              {expandedSections.photos && (
                <div className="section-content">
                  <p>Paste Space Image URL & press Enter</p>
                  <input
                    type="text"
                    placeholder="Paste image URL and press Enter"
                    onKeyDown={handleSpacePhotoUrlAdd}
                  />

                  {formData.spacePhotos.map((url, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginTop: "8px",
                      }}
                    >
                      <p className="url-preview" style={{ flex: 1, margin: 0 }}>
                        {url}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(i)}
                        style={{
                          background: "#dc3545",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          padding: "4px 8px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.description ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("description")}
              >
                <span>Description</span>
                <span>{expandedSections.description ? "▼" : "▶"}</span>
              </div>
              {expandedSections.description && (
                <div className="section-content">
                  <textarea
                    name="description"
                    placeholder="Describe your space to renters"
                    value={formData.description}
                    onChange={handleChange}
                    className="description-textarea"
                    maxLength={500}
                  />
                  <p className="textarea-hint">
                    Mention its best features, any access restrictions or other
                    things renters should know about.
                  </p>
                  <span className="character-count">
                    {formData.description.length}/500
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Availability */}
        {currentStep === 3 && (
          <div className="create-space-step">
            <div
              className={`collapsible-section ${expandedSections.access ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("access")}
              >
                <span>Access</span>
                <span>{expandedSections.access ? "▼" : "▶"}</span>
              </div>
              {expandedSections.access && (
                <div className="section-content">
                  <label>Time when renters can access to space</label>
                  <input
                    name="accessTime"
                    value={formData.accessTime}
                    onChange={handleChange}
                  />
                  <label>How will renters access to space?</label>
                  <input
                    name="accessMethod"
                    placeholder="Select access"
                    value={formData.accessMethod}
                    onChange={handleChange}
                  />
                  <label>What feature does the space have?</label>
                  <input
                    name="spaceFeatures"
                    placeholder="Select Features"
                    value={formData.spaceFeatures}
                    onChange={handleChange}
                  />
                  <div className="radio-group">
                    <label>
                      Are you using the space to store your own items?
                    </label>
                    <div>
                      <label>
                        <input
                          type="radio"
                          name="ownItems"
                          value="no"
                          checked={formData.ownItems === "no"}
                          onChange={handleChange}
                        />
                        No
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="ownItems"
                          value="yes"
                          checked={formData.ownItems === "yes"}
                          onChange={handleChange}
                        />
                        Yes
                      </label>
                    </div>
                  </div>
                  <div className="radio-group">
                    <label>
                      Are you using the space to store items of multiple
                      customers?
                    </label>
                    <div>
                      <label>
                        <input
                          type="radio"
                          name="multipleCustomers"
                          value="no"
                          checked={formData.multipleCustomers === "no"}
                          onChange={handleChange}
                        />
                        No
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="multipleCustomers"
                          value="yes"
                          checked={formData.multipleCustomers === "yes"}
                          onChange={handleChange}
                        />
                        Yes
                      </label>
                    </div>
                  </div>
                  <label>
                    How do you separate items of different customers?
                  </label>
                  <input
                    name="separationMethod"
                    placeholder="Describe"
                    value={formData.separationMethod}
                    onChange={handleChange}
                    maxLength={25}
                  />
                  <span className="character-count">
                    {formData.separationMethod.length}/25
                  </span>
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.rentalDetails ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("rentalDetails")}
              >
                <span>Rental details</span>
                <span>{expandedSections.rentalDetails ? "▼" : "▶"}</span>
              </div>
              {expandedSections.rentalDetails && (
                <div className="section-content">
                  <label>Shortest period of booking you will accept?</label>
                  <input
                    name="shortestBooking"
                    placeholder="1 Week"
                    value={formData.shortestBooking}
                    onChange={handleChange}
                  />
                  <label>
                    How much notice you will need before renter arrives
                  </label>
                  <input
                    name="noticePeriod"
                    placeholder="1 day"
                    value={formData.noticePeriod}
                    onChange={handleChange}
                  />
                  <div className="toggle-group">
                    <label>Instant Book</label>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="instantBook"
                        checked={formData.instantBook}
                        onChange={handleChange}
                      />
                      <span className="toggle-slider">
                        {formData.instantBook ? "Yes" : "No"}
                      </span>
                    </label>
                  </div>
                  <p className="toggle-hint">
                    Turn on instant booking to automatically accept all bookings
                  </p>
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.calendar ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("calendar")}
              >
                <span>Calendar</span>
                <span>{expandedSections.calendar ? "▼" : "▶"}</span>
              </div>
              {expandedSections.calendar && (
                <div className="section-content">
                  <div className="calendar-placeholder">
                    <p>Calendar will be displayed here</p>
                    <p>Make your space unavailable for particular dates.</p>
                    <Button variant="primary">ADD DATES</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 4: Earning */}
        {currentStep === 4 && (
          <div className="create-space-step">
            <div
              className={`collapsible-section ${expandedSections.pricing ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("pricing")}
              >
                <span>Pricing</span>
                <span>{expandedSections.pricing ? "▼" : "▶"}</span>
              </div>
              {expandedSections.pricing && (
                <div className="section-content">
                  <div className="counter-input">
                    <label>You earn (auto-calculated)</label>
                    <div className="counter-controls">
                      <span>${formData.earning}</span>
                    </div>
                    <span className="counter-label">Per month (10% less than customer pays)</span>
                  </div>
                  <div className="counter-input">
                    <label>Customer pays</label>
                    <div className="counter-controls">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => {
                            const newCustomerPays = Math.max(0, prev.customerPays - 1);
                            return {
                              ...prev,
                              customerPays: newCustomerPays,
                              earning: Math.round(newCustomerPays * 0.9),
                            };
                          })
                        }
                      >
                        -
                      </button>
                      <span>${formData.customerPays}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => {
                            const newCustomerPays = prev.customerPays + 1;
                            return {
                              ...prev,
                              customerPays: newCustomerPays,
                              earning: Math.round(newCustomerPays * 0.9),
                            };
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                    <span className="counter-label">Per month</span>
                  </div>
                  <p className="recommended-price">Recommended: $42 - $55</p>
                </div>
              )}
            </div>

            <div
              className={`collapsible-section ${expandedSections.deposit ? "expanded" : ""}`}
            >
              <div
                className="section-header"
                onClick={() => toggleSection("deposit")}
              >
                <span>Deposit</span>
                <span>{expandedSections.deposit ? "▼" : "▶"}</span>
              </div>
              {expandedSections.deposit && (
                <div className="section-content">
                  <div className="counter-input">
                    <label>Key deposit</label>
                    <div className="counter-controls">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            keyDeposit: Math.max(0, formData.keyDeposit - 1),
                          })
                        }
                      >
                        -
                      </button>
                      <span>${formData.keyDeposit}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            keyDeposit: formData.keyDeposit + 1,
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="create-space-footer">
        <Button variant="outline" onClick={() => navigate("/hosting")}>
          Save&Exit
        </Button>
        <Button
          variant="primary"
          onClick={handleNext}
          icon="→"
          iconPosition="right"
        >
          {currentStep === 4 ? (isEditMode ? "UPDATE" : "PUBLISH") : "NEXT"}
        </Button>
      </div>

      {showPublishModal && (
        <div
          className="publish-modal-overlay"
          onClick={() => setShowPublishModal(false)}
        >
          <div
            className="publish-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{isEditMode ? "READY TO UPDATE" : "READY TO PUBLISH"}</h2>
            <button
              type="button"
              className="publish-modal-close"
              onClick={() => setShowPublishModal(false)}
            >
              ×
            </button>
            <div className="space-preview-card">
              <img
                src={formData.spacePhotos[0] || "/default.jpg"}
                alt="Space preview"
              />
              <h3>{formData.title || "Space Name"}</h3>
              <p>${formData.customerPays}/mo</p>
              <div className="preview-actions">
                <Button variant="outline">Preview</Button>
                <Button variant="primary" onClick={confirmPublish}>
                  {isEditMode ? "Update" : "Publish"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateSpace;
