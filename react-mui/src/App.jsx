import React, { useState } from "react";
import {
  Alert, AppBar, Box, Button, Card, CardContent, Checkbox, Container,
  FormControl, FormControlLabel, FormGroup, InputLabel, MenuItem,
  Select, Stack, TextField, Toolbar, Typography
} from "@mui/material";
import { calculateQuote, euro, initialQuote, presets, services } from "./quote.js";

function QuoteForm({ details, onChange, onPreset, onReset, onSubmit, submitted }) {
  const numericFields = [
    { name: "rooms", label: "Number of rooms", min: 1, max: 20 },
    { name: "distance", label: "Distance (km)", min: 1, max: 2000 },
    { name: "floors", label: "Floors to carry items", min: 0, max: 50 }
  ];
  return (
    <Card variant="outlined">
      <CardContent sx={{ p: { xs: 2, sm: 3 }, "&:last-child": { pb: { xs: 2, sm: 3 } } }}>
        <Box component="form" onSubmit={onSubmit} noValidate>
          <Stack spacing={2.5}>
            <Typography component="h2" variant="h5" fontWeight={700}>Moving details</Typography>
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>Quick start</Typography>
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                {presets.map((preset) => (
                  <Button key={preset.label} variant="outlined" size="small" onClick={() => onPreset(preset)}>
                    {preset.label}
                  </Button>
                ))}
              </Stack>
            </Box>
            <FormControl fullWidth>
              <InputLabel id="service-label">Service</InputLabel>
              <Select labelId="service-label" id="service" label="Service" value={details.service}
                onChange={(event) => onChange("service", event.target.value)}>
                {services.map((service) => (
                  <MenuItem key={service.id} value={service.id}>{service.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
            {numericFields.map(({ name, label, min, max }) => {
              const value = details[name];
              const invalid = (submitted || value !== "") &&
                (value === "" || !Number.isInteger(Number(value)) || Number(value) < min || Number(value) > max);
              return (
                <TextField key={name} label={label} type="number" value={value} fullWidth
                  onChange={(event) => onChange(name, event.target.value)}
                  slotProps={{ htmlInput: { min, max, step: 1 } }}
                  error={invalid} helperText={invalid ? `Enter a whole number from ${min} to ${max}.` : undefined} />
              );
            })}
            <FormGroup>
              <FormControlLabel label="Elevator available" control={
                <Checkbox checked={details.elevator} onChange={(event) => onChange("elevator", event.target.checked)} />
              } />
              <FormControlLabel label="Add packing service" control={
                <Checkbox checked={details.packing} onChange={(event) => onChange("packing", event.target.checked)} />
              } />
            </FormGroup>
            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              <Button type="submit" variant="contained">Calculate estimate</Button>
              <Button type="button" onClick={onReset}>Reset</Button>
            </Stack>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
}

function CostSummary({ quote }) {
  return (
    <Card variant="outlined" sx={{ alignSelf: "start", position: { lg: "sticky" }, top: 24 }}>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Typography component="h2" variant="h5" fontWeight={700} gutterBottom>Cost summary</Typography>
        <Box aria-live="polite">
          {quote ? (
            <Typography variant="h4" color="primary.main" fontWeight={700} sx={{ mb: 2 }}>
              {euro(quote.total)}
            </Typography>
          ) : <Typography color="text.secondary">Enter a valid distance and moving details to see the estimate.</Typography>}
        </Box>
        {quote && (
          <>
            <Box aria-hidden="true" sx={{ display: "flex", height: 12, overflow: "hidden", borderRadius: 8, mb: 2 }}>
              {quote.costs.map((cost) => (
                <Box key={cost.label} sx={{ width: `${cost.amount / quote.total * 100}%`, bgcolor: cost.color }} />
              ))}
            </Box>
            <Stack component="dl" spacing={1} sx={{ m: 0 }}>
              {quote.costs.map((cost) => (
                <Box key={cost.label} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderBottom: 1, borderColor: "divider", pb: 1 }}>
                  <Typography component="dt" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box component="span" aria-hidden="true" sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: cost.color }} />
                    {cost.label}
                  </Typography>
                  <Typography component="dd" fontWeight={600} sx={{ m: 0 }}>{euro(cost.amount)}</Typography>
                </Box>
              ))}
            </Stack>
          </>
        )}
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 2 }}>
          Demo prices for the MoveEasy project.
        </Typography>
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [details, setDetails] = useState(initialQuote);
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState("");
  const quote = calculateQuote(details);
  const changeField = (name, value) => {
    setDetails((current) => ({ ...current, [name]: value }));
    setNotice("");
  };
  const applyPreset = ({ service, rooms, floors, elevator, packing }) => {
    setDetails((current) => ({ ...current, service, rooms, floors, elevator, packing }));
    setNotice("");
  };
  const reset = () => {
    setDetails({ ...initialQuote });
    setSubmitted(false);
    setNotice("");
  };
  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setNotice(quote ? "Estimate calculated successfully." : "");
  };

  return (
    <>
      <AppBar position="static" elevation={0}>
        <Toolbar><Typography variant="h6" fontWeight={700}>MoveEasy</Typography></Toolbar>
      </AppBar>
      <Box sx={{ background: "linear-gradient(120deg, #e5eff7, #e1f1ed)", py: { xs: 3, sm: 5 } }}>
        <Container maxWidth="lg">
          <Typography variant="overline" color="primary.main" fontWeight={700}>Moving services</Typography>
          <Typography component="h1" variant="h3" fontWeight={700} sx={{ fontSize: { xs: "2rem", sm: "3rem" } }}>
            Get a Quote
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>Plan your move and compare the estimated costs.</Typography>
        </Container>
      </Box>
      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        {notice && <Alert severity="success" sx={{ mb: 2 }}>{notice}</Alert>}
        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", lg: "1.6fr 1fr" } }}>
          <QuoteForm details={details} onChange={changeField} onPreset={applyPreset}
            onReset={reset} onSubmit={submit} submitted={submitted} />
          <CostSummary quote={quote} />
        </Box>
      </Container>
    </>
  );
}
