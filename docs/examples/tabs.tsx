import { Tabs, TabsContent, TabsList, TabsTrigger, Text } from "antlitz";
import { RADII } from "./shared";

export function Basic() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Text size="sm">Your name and email address.</Text>
      </TabsContent>
      <TabsContent value="password">
        <Text size="sm">Change the password you sign in with.</Text>
      </TabsContent>
      <TabsContent value="billing">
        <Text size="sm">Invoices and the card on file.</Text>
      </TabsContent>
    </Tabs>
  );
}

export function Soft() {
  return (
    <Tabs defaultValue="week" variant="soft">
      <TabsList aria-label="Range">
        <TabsTrigger value="day">Day</TabsTrigger>
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
      <TabsContent value="day">
        <Text size="sm">Today, hour by hour.</Text>
      </TabsContent>
      <TabsContent value="week">
        <Text size="sm">The last seven days.</Text>
      </TabsContent>
      <TabsContent value="month">
        <Text size="sm">The last thirty days.</Text>
      </TabsContent>
    </Tabs>
  );
}

export function Vertical() {
  return (
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList aria-label="Preferences">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="appearance">Appearance</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <Text size="sm">Language and region.</Text>
      </TabsContent>
      <TabsContent value="appearance">
        <Text size="sm">Theme and density.</Text>
      </TabsContent>
      <TabsContent value="notifications">
        <Text size="sm">What reaches your inbox.</Text>
      </TabsContent>
    </Tabs>
  );
}

export function Disabled() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="deployments" disabled>
          Deployments
        </TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Text size="sm">Arrow keys skip the disabled tab.</Text>
      </TabsContent>
      <TabsContent value="deployments">
        <Text size="sm">Unreachable.</Text>
      </TabsContent>
      <TabsContent value="settings">
        <Text size="sm">Project settings.</Text>
      </TabsContent>
    </Tabs>
  );
}

export function Sizes() {
  return (["sm", "md", "lg"] as const).map((size) => (
    <Tabs key={size} defaultValue="one" variant="soft" size={size}>
      <TabsList aria-label={`Size ${size}`}>
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two">Two</TabsTrigger>
      </TabsList>
      <TabsContent value="one">
        <Text size="sm">The first panel.</Text>
      </TabsContent>
      <TabsContent value="two">
        <Text size="sm">The second panel.</Text>
      </TabsContent>
    </Tabs>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Tabs key={radius} defaultValue="one" variant="soft" radius={radius}>
      <TabsList aria-label={`Radius ${radius}`}>
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two">Two</TabsTrigger>
      </TabsList>
      <TabsContent value="one">
        <Text size="sm">The first panel.</Text>
      </TabsContent>
      <TabsContent value="two">
        <Text size="sm">The second panel.</Text>
      </TabsContent>
    </Tabs>
  ));
}
