import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { executeSelect, executeInsert, executeUpdate, executeDelete } from '@/services/api'
import { Database, Search, Loader2, Users, Car, Ticket, Building2, Plus, Edit, Trash2, Sun, Moon } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('search')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') !== 'light'
    }
    return true
  })

  // Search form states
  const [employeeName, setEmployeeName] = useState('')
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [licensePlate, setLicensePlate] = useState('')
  const [parkadeName, setParkadeName] = useState('')
  const [ticketType, setTicketType] = useState('')
  const [parkadeMinLevels, setParkadeMinLevels] = useState('')

  // Insert form states
  const [newEmployee, setNewEmployee] = useState({ name: '', email: '', phone: '', parkadeID: '' })
  const [newUser, setNewUser] = useState({ userID: '', name: '', email: '' })
  const [newVehicle, setNewVehicle] = useState({ licensePlate: '', type: '' })
  const [newParkade, setNewParkade] = useState({ parkadeID: '', name: '', location: '', totalCapacity: '' })
  const [newTicket, setNewTicket] = useState({ ticketID: '', amount: '', licensePlate: '', type: '', parkadeID: '' })

  // Update form states (separate from Add forms)
  const [employeeUpdate, setEmployeeUpdate] = useState({ name: '', email: '', phone: '', parkadeID: '' })
  const [userUpdate, setUserUpdate] = useState({ name: '', email: '' })
  const [vehicleUpdate, setVehicleUpdate] = useState({ type: '' })
  const [parkadeUpdate, setParkadeUpdate] = useState({ name: '', location: '', totalCapacity: '' })

  // Update/Delete states
  const [selectedEmployeeID, setSelectedEmployeeID] = useState('')
  const [selectedUserID, setSelectedUserID] = useState('')
  const [selectedLicensePlate, setSelectedLicensePlate] = useState('')
  const [selectedParkadeID, setSelectedParkadeID] = useState('')
  const [selectedTicketID, setSelectedTicketID] = useState('')

  const clearMessages = () => {
    setError(null)
    setSuccess(null)
  }

  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    if (isDarkMode) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDarkMode])

  // Clear results when switching tabs
  useEffect(() => {
    setResults(null)
    setError(null)
    setSuccess(null)
  }, [activeTab])

  const toggleTheme = () => setIsDarkMode((prev) => !prev)

  const executeQuery = async (sql, binds = {}, isSelect = true) => {
    setLoading(true)
    clearMessages()
    setResults(null)

    try {
      const response = isSelect 
        ? await executeSelect(sql, binds)
        : await executeInsert(sql, binds)
      
      if (response.success) {
        if (isSelect) {
          setResults(response.data || [])
        } else {
          setSuccess('Operation completed successfully!')
          // Refresh the list
          if (activeTab === 'employees') searchEmployees()
          else if (activeTab === 'users') searchUsers()
          else if (activeTab === 'vehicles') searchVehicles()
          else if (activeTab === 'parkades') searchParkades()
          else if (activeTab === 'tickets') searchTickets()
        }
        setError(null)
      } else {
        throw new Error(response.message || 'Operation failed')
      }
    } catch (err) {
      setError(err.message)
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  const executeUpdateQuery = async (sql, binds) => {
    setLoading(true)
    clearMessages()

    try {
      const response = await executeUpdate(sql, binds)
      if (response.success) {
        setSuccess('Update completed successfully!')
        // Refresh the list
        if (activeTab === 'employees') searchEmployees()
        else if (activeTab === 'users') searchUsers()
        else if (activeTab === 'vehicles') searchVehicles()
        else if (activeTab === 'parkades') searchParkades()
      } else {
        throw new Error(response.message || response.error || 'Update failed - no rows were updated. Check if the ID exists.')
      }
    } catch (err) {
      console.error('Update error:', err)
      setError(err.message || 'Error executing update')
    } finally {
      setLoading(false)
    }
  }

  const executeDeleteQuery = async (sql, binds) => {
    setLoading(true)
    clearMessages()

    try {
      const response = await executeDelete(sql, binds)
      if (response.success) {
        setSuccess('Delete completed successfully!')
        // Refresh the list
        if (activeTab === 'employees') searchEmployees()
        else if (activeTab === 'users') searchUsers()
        else if (activeTab === 'vehicles') searchVehicles()
        else if (activeTab === 'parkades') searchParkades()
        else if (activeTab === 'tickets') searchTickets()
      } else {
        throw new Error(response.message || 'Delete failed')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const searchEmployees = async () => {
    const sql = employeeName.trim()
      ? `SELECT EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID FROM Employee WHERE UPPER(EmployeeName) LIKE UPPER(:name)`
      : `SELECT EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID FROM Employee ORDER BY EmployeeName`
    
    const binds = employeeName.trim() ? { name: `%${employeeName}%` } : {}
    await executeQuery(sql, binds)
  }

  const searchUsers = async () => {
    let sql = `SELECT userID, Name, Email FROM "User" WHERE 1=1`
    const binds = {}
    
    if (userName.trim()) {
      sql += ` AND UPPER(Name) LIKE UPPER(:name)`
      binds.name = `%${userName}%`
    }
    if (userEmail.trim()) {
      sql += ` AND UPPER(Email) LIKE UPPER(:email)`
      binds.email = `%${userEmail}%`
    }
    
    sql += ` ORDER BY Name`
    await executeQuery(sql, binds)
  }

  const searchVehicles = async () => {
    const sql = licensePlate.trim()
      ? `SELECT LicencePlate, Type FROM Vehicle WHERE UPPER(LicencePlate) LIKE UPPER(:plate)`
      : `SELECT LicencePlate, Type FROM Vehicle ORDER BY LicencePlate`
    
    const binds = licensePlate.trim() ? { plate: `%${licensePlate}%` } : {}
    await executeQuery(sql, binds)
  }

  const searchParkades = async () => {
    const sql = parkadeName.trim()
      ? `SELECT ParkadeID, Name, Location, TotalCapacity, OccupiedSpots, AvailableSpots FROM Parkade WHERE UPPER(Name) LIKE UPPER(:name)`
      : `SELECT ParkadeID, Name, Location, TotalCapacity, OccupiedSpots, AvailableSpots FROM Parkade ORDER BY Name`
    
    const binds = parkadeName.trim() ? { name: `%${parkadeName}%` } : {}
    await executeQuery(sql, binds)
  }

  const searchTickets = async () => {
    let sql = `SELECT pt.TicketID, pt.Amount, pt.Type, pt.IssueTime, v.LicencePlate, v.Type as VehicleType, p.Name as ParkadeName 
               FROM ParkingTicket pt 
               JOIN Vehicle v ON pt.LicencePlate = v.LicencePlate 
               LEFT JOIN Parkade p ON pt.ParkadeID = p.ParkadeID 
               WHERE 1=1`
    const binds = {}
    
    if (ticketType.trim()) {
      sql += ` AND UPPER(pt.Type) LIKE UPPER(:type)`
      binds.type = `%${ticketType}%`
    }
    
    sql += ` ORDER BY pt.IssueTime DESC`
    await executeQuery(sql, binds)
  }



  const runParkadeLevelsJoin = async () => {
    const minLevels = parseInt(parkadeMinLevels || '0')

    const sql = `
      SELECT p.ParkadeID,
             p.Name          AS ParkadeName,
             l.LevelID,
             l.FloorNumber,
             l.TotalCapacity,
             l.spotsTaken
      FROM Parkade p
      JOIN LevelsAtParkade l ON p.ParkadeID = l.ParkadeID
      WHERE p.ParkadeID IN (
        SELECT ParkadeID
        FROM LevelsAtParkade
        GROUP BY ParkadeID
        HAVING COUNT(*) >= :minLevels
      )
      ORDER BY p.ParkadeID, l.FloorNumber
    `
    await executeQuery(sql, { minLevels })
  }

  const runTicketRevenueByParkade = async () => {
    const sql = `
      SELECT p.ParkadeID,
             p.Name,
             COUNT(pt.TicketID)       AS TicketCount,
             NVL(SUM(pt.Amount), 0)   AS TotalRevenue
      FROM Parkade p
      LEFT JOIN ParkingTicket pt ON p.ParkadeID = pt.ParkadeID
      GROUP BY p.ParkadeID, p.Name
      ORDER BY TotalRevenue DESC
    `
    await executeQuery(sql, {})
  }

  const runHighAverageTicketAmount = async () => {
    const sql = `
      SELECT p.ParkadeID,
             p.Name,
             AVG(pt.Amount) AS AvgTicketAmount,
             COUNT(pt.TicketID) AS TicketCount
      FROM Parkade p
      JOIN ParkingTicket pt ON p.ParkadeID = pt.ParkadeID
      GROUP BY p.ParkadeID, p.Name
      HAVING AVG(pt.Amount) > 60
      ORDER BY AvgTicketAmount DESC
    `
    await executeQuery(sql, {})
  }

  const runNestedAggregationQuery = async () => {
    const sql = `
      SELECT p.ParkadeID,
             p.Name,
             AVG(pt.Amount) AS ParkadeAvgAmount
      FROM Parkade p
      JOIN ParkingTicket pt ON p.ParkadeID = pt.ParkadeID
      GROUP BY p.ParkadeID, p.Name
      HAVING AVG(pt.Amount) > (
        SELECT AVG(Amount) FROM ParkingTicket
      )
      ORDER BY ParkadeAvgAmount DESC
    `
    await executeQuery(sql, {})
  }

  const runDivisionQuery = async () => {
    const sql = `
      SELECT u.userID, u.Name
      FROM "User" u
      WHERE NOT EXISTS (
        SELECT t.ParkadeID
        FROM Tracks t
        WHERE t.userID = u.userID
          AND NOT EXISTS (
            SELECT 1
            FROM ParkingPassOwns pp
            WHERE pp.userID = u.userID
              AND pp.parkadeAccess LIKE t.ParkadeID || '%'
          )
      )
    `
    await executeQuery(sql, {})
  }

  const addEmployee = async () => {
    if (!newEmployee.name || !newEmployee.email) {
      setError('Name and Email are required')
      return
    }
    
    setLoading(true)
    clearMessages()
    
    try {
      // Get next employee ID - handle NULL case
      const maxIdResponse = await executeSelect('SELECT NVL(MAX(EmployeesID), 0) as maxId FROM Employee', {})
      const nextId = maxIdResponse.success && maxIdResponse.data && maxIdResponse.data[0]?.MAXID 
        ? maxIdResponse.data[0].MAXID + 1 
        : 1

      const sql = `INSERT INTO Employee (EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID) 
                   VALUES (:id, :name, :email, :phone, :parkadeID)`
      const binds = {
        id: nextId,
        name: newEmployee.name,
        email: newEmployee.email,
        phone: newEmployee.phone || null,
        parkadeID: newEmployee.parkadeID || null
      }
      
      const response = await executeInsert(sql, binds)
      if (response.success) {
        setSuccess('Employee added successfully!')
        setNewEmployee({ name: '', email: '', phone: '', parkadeID: '' })
        // Refresh the list
        await searchEmployees()
      } else {
        throw new Error(response.message || 'Failed to add employee')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const addUser = async () => {
    if (!newUser.userID || !newUser.name || !newUser.email) {
      setError('User ID, Name, and Email are required')
      return
    }
    
    const sql = `INSERT INTO "User" (userID, Name, Email) VALUES (:userID, :name, :email)`
    const binds = {
      userID: newUser.userID,
      name: newUser.name,
      email: newUser.email
    }
    
    await executeQuery(sql, binds, false)
    setNewUser({ userID: '', name: '', email: '' })
  }

  const addVehicle = async () => {
    if (!newVehicle.licensePlate || !newVehicle.type) {
      setError('License Plate and Type are required')
      return
    }
    
    const sql = `INSERT INTO Vehicle (LicencePlate, Type) VALUES (:plate, :type)`
    const binds = {
      plate: newVehicle.licensePlate,
      type: newVehicle.type
    }
    
    await executeQuery(sql, binds, false)
    setNewVehicle({ licensePlate: '', type: '' })
  }

  const addParkade = async () => {
    if (!newParkade.parkadeID || !newParkade.name || !newParkade.totalCapacity) {
      setError('Parkade ID, Name, and Total Capacity are required')
      return
    }
    
    const sql = `INSERT INTO Parkade (ParkadeID, Name, Location, TotalCapacity, OccupiedSpots, AvailableSpots) 
                 VALUES (:id, :name, :location, :capacity, 0, :capacity)`
    const binds = {
      id: newParkade.parkadeID,
      name: newParkade.name,
      location: newParkade.location || null,
      capacity: parseInt(newParkade.totalCapacity)
    }
    
    await executeQuery(sql, binds, false)
    setNewParkade({ parkadeID: '', name: '', location: '', totalCapacity: '' })
  }

  const addTicket = async () => {
    if (!newTicket.ticketID || !newTicket.amount || !newTicket.licensePlate || !newTicket.type) {
      setError('Ticket ID, Amount, License Plate, and Type are required')
      return
    }
    
    const sql = `INSERT INTO ParkingTicket (TicketID, Amount, LicencePlate, Type, ParkadeID) 
                 VALUES (:id, :amount, :plate, :type, :parkadeID)`
    const binds = {
      id: newTicket.ticketID,
      amount: parseFloat(newTicket.amount),
      plate: newTicket.licensePlate,
      type: newTicket.type,
      parkadeID: newTicket.parkadeID || null
    }
    
    await executeQuery(sql, binds, false)
    setNewTicket({ ticketID: '', amount: '', licensePlate: '', type: '', parkadeID: '' })
  }

  const handleUpdateEmployee = async () => {
    if (!selectedEmployeeID || !employeeUpdate.name || !employeeUpdate.email) {
      setError('Please select an employee and provide Name and Email')
      return
    }
    
    // Validate EmployeeID is a number
    const employeeId = parseInt(selectedEmployeeID)
    if (isNaN(employeeId)) {
      setError('Employee ID must be a valid number')
      return
    }
    
    const sql = `UPDATE Employee SET EmployeeName = :name, Email = :email, PhoneNumber = :phone, ParkadeID = :parkadeID 
                 WHERE EmployeesID = :id`
    const binds = {
      id: employeeId,
      name: employeeUpdate.name.trim(),
      email: employeeUpdate.email.trim(),
      phone: employeeUpdate.phone && employeeUpdate.phone.trim() ? employeeUpdate.phone.trim() : null,
      parkadeID: employeeUpdate.parkadeID && employeeUpdate.parkadeID.trim() ? employeeUpdate.parkadeID.trim() : null
    }
    
    try {
      await executeUpdateQuery(sql, binds)
      // Clear update form after successful update
      setEmployeeUpdate({ name: '', email: '', phone: '', parkadeID: '' })
      setSelectedEmployeeID('')
    } catch (err) {
      // Error is already set in executeUpdateQuery
      console.error('Update employee error:', err)
    }
  }

  const handleUpdateUser = async () => {
    if (!selectedUserID || !userUpdate.name || !userUpdate.email) {
      setError('Please select a user and provide Name and Email')
      return
    }
    
    const sql = `UPDATE "User" SET Name = :name, Email = :email WHERE userID = :userID`
    const binds = {
      userID: selectedUserID,
      name: userUpdate.name,
      email: userUpdate.email
    }
    
    await executeUpdateQuery(sql, binds)
    setUserUpdate({ name: '', email: '' })
    setSelectedUserID('')
  }

  const handleUpdateVehicle = async () => {
    if (!selectedLicensePlate || !vehicleUpdate.type) {
      setError('Please select a vehicle and provide Type')
      return
    }
    
    const sql = `UPDATE Vehicle SET Type = :type WHERE LicencePlate = :plate`
    const binds = {
      plate: selectedLicensePlate,
      type: vehicleUpdate.type
    }
    
    await executeUpdateQuery(sql, binds)
    setVehicleUpdate({ type: '' })
    setSelectedLicensePlate('')
  }

  const handleUpdateParkade = async () => {
    if (!selectedParkadeID || !parkadeUpdate.name || !parkadeUpdate.totalCapacity) {
      setError('Please select a parkade and provide Name and Total Capacity')
      return
    }
    
    const sql = `UPDATE Parkade SET Name = :name, Location = :location, TotalCapacity = :capacity 
                 WHERE ParkadeID = :id`
    const binds = {
      id: selectedParkadeID,
      name: parkadeUpdate.name,
      location: parkadeUpdate.location || null,
      capacity: parseInt(parkadeUpdate.totalCapacity)
    }
    
    await executeUpdateQuery(sql, binds)
    setParkadeUpdate({ name: '', location: '', totalCapacity: '' })
    setSelectedParkadeID('')
  }

  const deleteEmployee = async () => {
    if (!selectedEmployeeID) {
      setError('Please enter an Employee ID to delete')
      return
    }
    
    const sql = `DELETE FROM Employee WHERE EmployeesID = :id`
    const binds = { id: parseInt(selectedEmployeeID) }
    await executeDeleteQuery(sql, binds)
    setSelectedEmployeeID('')
  }

  const deleteUser = async () => {
    if (!selectedUserID) {
      setError('Please enter a User ID to delete')
      return
    }
    
    const sql = `DELETE FROM "User" WHERE userID = :userID`
    const binds = { userID: selectedUserID }
    await executeDeleteQuery(sql, binds)
    setSelectedUserID('')
  }

  const deleteVehicle = async () => {
    if (!selectedLicensePlate) {
      setError('Please enter a License Plate to delete')
      return
    }
    
    const sql = `DELETE FROM Vehicle WHERE LicencePlate = :plate`
    const binds = { plate: selectedLicensePlate }
    await executeDeleteQuery(sql, binds)
    setSelectedLicensePlate('')
  }

  const deleteParkade = async () => {
    if (!selectedParkadeID) {
      setError('Please enter a Parkade ID to delete')
      return
    }
    
    const sql = `DELETE FROM Parkade WHERE ParkadeID = :id`
    const binds = { id: selectedParkadeID }
    await executeDeleteQuery(sql, binds)
    setSelectedParkadeID('')
  }

  const deleteTicket = async () => {
    if (!selectedTicketID) {
      setError('Please enter a Ticket ID to delete')
      return
    }
    
    const sql = `DELETE FROM ParkingTicket WHERE TicketID = :id`
    const binds = { id: selectedTicketID }
    await executeDeleteQuery(sql, binds)
    setSelectedTicketID('')
  }

  const renderResults = () => {
    if (!results) return null

    if (results.length === 0) {
      return <p className="mt-4 text-sm text-muted-foreground">No results found.</p>
    }

    const columns = Object.keys(results[0])

    return (
      <div className="mt-4 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead key={col} className="capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.map((row, idx) => (
              <TableRow key={idx}>
                {columns.map((col) => (
                  <TableCell key={col}>
                    {row[col] !== null && row[col] !== undefined ? String(row[col]) : '-'}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-2 text-sm text-muted-foreground">
          {results.length} result{results.length !== 1 ? 's' : ''} found
        </p>
      </div>
    )
  }

  const renderMessage = () => {
    if (error) {
      return (
        <div className="rounded-md border border-red-500 bg-red-50 p-4 mb-4">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )
    }
    if (success) {
      return (
        <div className="rounded-md border border-green-500 bg-green-50 p-4 mb-4">
          <p className="text-sm text-green-800">{success}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto max-w-7xl">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold glow-text">Smart Parking Management System</h1>
          <p className="text-muted-foreground mt-1">Manage parking information</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleTheme}
          aria-pressed={isDarkMode}
          className="glass-panel border border-border/40 shadow-lg flex items-center gap-2 text-sm font-medium"
        >
          {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {isDarkMode ? 'Light mode' : 'Dark mode'}
        </Button>
      </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="search">Search</TabsTrigger>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
            <TabsTrigger value="parkades">Parkades</TabsTrigger>
            <TabsTrigger value="tickets">Tickets</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Quick Search</CardTitle>
                <CardDescription>Search across the parking system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Employee Name</label>
                    <div className="flex gap-2">
                      <Input
                        value={employeeName}
                        onChange={(e) => setEmployeeName(e.target.value)}
                        placeholder="Enter employee name..."
                        onKeyDown={(e) => e.key === 'Enter' && searchEmployees()}
                      />
                      <Button onClick={searchEmployees} disabled={loading}>
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">User Name</label>
                    <div className="flex gap-2">
                      <Input
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Enter user name..."
                        onKeyDown={(e) => e.key === 'Enter' && searchUsers()}
                      />
                      <Button onClick={searchUsers} disabled={loading}>
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">License Plate</label>
                    <div className="flex gap-2">
                      <Input
                        value={licensePlate}
                        onChange={(e) => setLicensePlate(e.target.value)}
                        placeholder="Enter license plate..."
                        onKeyDown={(e) => e.key === 'Enter' && searchVehicles()}
                      />
                      <Button onClick={searchVehicles} disabled={loading}>
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Parkade Name</label>
                    <div className="flex gap-2">
                      <Input
                        value={parkadeName}
                        onChange={(e) => setParkadeName(e.target.value)}
                        placeholder="Enter parkade name..."
                        onKeyDown={(e) => e.key === 'Enter' && searchParkades()}
                      />
                      <Button onClick={searchParkades} disabled={loading}>
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                {renderMessage()}
                {renderResults()}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="employees" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Search Employees
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={employeeName}
                      onChange={(e) => setEmployeeName(e.target.value)}
                      placeholder="Employee name (leave empty for all)..."
                      onKeyDown={(e) => e.key === 'Enter' && searchEmployees()}
                    />
                    <Button onClick={searchEmployees} disabled={loading}>
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    </Button>
                  </div>
                  {renderResults()}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add Employee
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Name *"
                    value={newEmployee.name}
                    onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                  />
                  <Input
                    placeholder="Email *"
                    value={newEmployee.email}
                    onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
                  />
                  <Input
                    placeholder="Phone Number"
                    value={newEmployee.phone}
                    onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
                  />
                  <Input
                    placeholder="Parkade ID"
                    value={newEmployee.parkadeID}
                    onChange={(e) => setNewEmployee({...newEmployee, parkadeID: e.target.value})}
                  />
                  <Button onClick={addEmployee} disabled={loading} className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
                    Add Employee
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit className="h-5 w-5" />
                    Update Employee
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Employee ID *"
                    value={selectedEmployeeID}
                    onChange={(e) => setSelectedEmployeeID(e.target.value)}
                  />
                  <Input
                    placeholder="New Name *"
                    value={employeeUpdate.name}
                    onChange={(e) => setEmployeeUpdate({...employeeUpdate, name: e.target.value})}
                  />
                  <Input
                    placeholder="New Email *"
                    value={employeeUpdate.email}
                    onChange={(e) => setEmployeeUpdate({...employeeUpdate, email: e.target.value})}
                  />
                  <Input
                    placeholder="New Phone Number"
                    value={employeeUpdate.phone}
                    onChange={(e) => setEmployeeUpdate({...employeeUpdate, phone: e.target.value})}
                  />
                  <Input
                    placeholder="New Parkade ID"
                    value={employeeUpdate.parkadeID}
                    onChange={(e) => setEmployeeUpdate({...employeeUpdate, parkadeID: e.target.value})}
                  />
                  <Button onClick={handleUpdateEmployee} disabled={loading} variant="outline" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
                    Update Employee
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Delete Employee
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Employee ID to delete *"
                    value={selectedEmployeeID}
                    onChange={(e) => setSelectedEmployeeID(e.target.value)}
                  />
                  <Button onClick={deleteEmployee} disabled={loading} variant="destructive" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Trash2 className="h-4 w-4 mr-2" />}
                    Delete Employee
                  </Button>
                </CardContent>
              </Card>
            </div>
            {renderMessage()}
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Search Users
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="User name (optional)..."
                    onKeyDown={(e) => e.key === 'Enter' && searchUsers()}
                  />
                  <Input
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="Email (optional)..."
                    onKeyDown={(e) => e.key === 'Enter' && searchUsers()}
                  />
                  <Button onClick={searchUsers} disabled={loading} className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Search className="h-4 w-4 mr-2" />}
                    Search Users
                  </Button>
                  {renderResults()}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add User
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="User ID *"
                    value={newUser.userID}
                    onChange={(e) => setNewUser({...newUser, userID: e.target.value})}
                  />
                  <Input
                    placeholder="Name *"
                    value={newUser.name}
                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  />
                  <Input
                    placeholder="Email *"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  />
                  <Button onClick={addUser} disabled={loading} className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
                    Add User
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit className="h-5 w-5" />
                    Update User
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="User ID *"
                    value={selectedUserID}
                    onChange={(e) => setSelectedUserID(e.target.value)}
                  />
                  <Input
                    placeholder="New Name *"
                    value={userUpdate.name}
                    onChange={(e) => setUserUpdate({...userUpdate, name: e.target.value})}
                  />
                  <Input
                    placeholder="New Email *"
                    value={userUpdate.email}
                    onChange={(e) => setUserUpdate({...userUpdate, email: e.target.value})}
                  />
                  <Button onClick={handleUpdateUser} disabled={loading} variant="outline" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
                    Update User
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Delete User
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="User ID to delete *"
                    value={selectedUserID}
                    onChange={(e) => setSelectedUserID(e.target.value)}
                  />
                  <Button onClick={deleteUser} disabled={loading} variant="destructive" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Trash2 className="h-4 w-4 mr-2" />}
                    Delete User
                  </Button>
                </CardContent>
              </Card>
            </div>
            {renderMessage()}
          </TabsContent>

          <TabsContent value="vehicles" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Car className="h-5 w-5" />
                    Search Vehicles
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={licensePlate}
                      onChange={(e) => setLicensePlate(e.target.value)}
                      placeholder="License plate (leave empty for all)..."
                      onKeyDown={(e) => e.key === 'Enter' && searchVehicles()}
                    />
                    <Button onClick={searchVehicles} disabled={loading}>
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    </Button>
                  </div>
                  {renderResults()}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add Vehicle
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="License Plate *"
                    value={newVehicle.licensePlate}
                    onChange={(e) => setNewVehicle({...newVehicle, licensePlate: e.target.value})}
                  />
                  <Input
                    placeholder="Vehicle Type *"
                    value={newVehicle.type}
                    onChange={(e) => setNewVehicle({...newVehicle, type: e.target.value})}
                  />
                  <Button onClick={addVehicle} disabled={loading} className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
                    Add Vehicle
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit className="h-5 w-5" />
                    Update Vehicle
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="License Plate *"
                    value={selectedLicensePlate}
                    onChange={(e) => setSelectedLicensePlate(e.target.value)}
                  />
                  <Input
                    placeholder="New Type *"
                    value={vehicleUpdate.type}
                    onChange={(e) => setVehicleUpdate({...vehicleUpdate, type: e.target.value})}
                  />
                  <Button onClick={handleUpdateVehicle} disabled={loading} variant="outline" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
                    Update Vehicle
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Delete Vehicle
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="License Plate to delete *"
                    value={selectedLicensePlate}
                    onChange={(e) => setSelectedLicensePlate(e.target.value)}
                  />
                  <Button onClick={deleteVehicle} disabled={loading} variant="destructive" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Trash2 className="h-4 w-4 mr-2" />}
                    Delete Vehicle
                  </Button>
                </CardContent>
              </Card>
            </div>
            {renderMessage()}
          </TabsContent>

          <TabsContent value="parkades" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Search Parkades
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-2">
                      <Input
                        value={parkadeName}
                        onChange={(e) => setParkadeName(e.target.value)}
                        placeholder="Parkade name (leave empty for all)..."
                        onKeyDown={(e) => e.key === 'Enter' && searchParkades()}
                      />
                      <Button onClick={searchParkades} disabled={loading}>
                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                      </Button>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Input
                        type="number"
                        min="0"
                        value={parkadeMinLevels}
                        onChange={(e) => setParkadeMinLevels(e.target.value)}
                        placeholder="Min # of levels (e.g., 2)"
                      />
                      <Button onClick={runParkadeLevelsJoin} disabled={loading} variant="outline" className="w-full">
                        {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                        View Parkades with ≥ N Levels (JOIN)
                      </Button>
                    </div>
                  </div>
                  {renderResults()}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add Parkade
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Parkade ID *"
                    value={newParkade.parkadeID}
                    onChange={(e) => setNewParkade({...newParkade, parkadeID: e.target.value})}
                  />
                  <Input
                    placeholder="Name *"
                    value={newParkade.name}
                    onChange={(e) => setNewParkade({...newParkade, name: e.target.value})}
                  />
                  <Input
                    placeholder="Location"
                    value={newParkade.location}
                    onChange={(e) => setNewParkade({...newParkade, location: e.target.value})}
                  />
                  <Input
                    placeholder="Total Capacity *"
                    type="number"
                    value={newParkade.totalCapacity}
                    onChange={(e) => setNewParkade({...newParkade, totalCapacity: e.target.value})}
                  />
                  <Button onClick={addParkade} disabled={loading} className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
                    Add Parkade
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit className="h-5 w-5" />
                    Update Parkade
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Parkade ID *"
                    value={selectedParkadeID}
                    onChange={(e) => setSelectedParkadeID(e.target.value)}
                  />
                  <Input
                    placeholder="New Name *"
                    value={parkadeUpdate.name}
                    onChange={(e) => setParkadeUpdate({...parkadeUpdate, name: e.target.value})}
                  />
                  <Input
                    placeholder="New Location"
                    value={parkadeUpdate.location}
                    onChange={(e) => setParkadeUpdate({...parkadeUpdate, location: e.target.value})}
                  />
                  <Input
                    placeholder="New Total Capacity *"
                    type="number"
                    value={parkadeUpdate.totalCapacity}
                    onChange={(e) => setParkadeUpdate({...parkadeUpdate, totalCapacity: e.target.value})}
                  />
                  <Button onClick={handleUpdateParkade} disabled={loading} variant="outline" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
                    Update Parkade
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Delete Parkade
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Parkade ID to delete *"
                    value={selectedParkadeID}
                    onChange={(e) => setSelectedParkadeID(e.target.value)}
                  />
                  <Button onClick={deleteParkade} disabled={loading} variant="destructive" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Trash2 className="h-4 w-4 mr-2" />}
                    Delete Parkade
                  </Button>
                </CardContent>
              </Card>
            </div>
            {renderMessage()}
          </TabsContent>

          <TabsContent value="tickets" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Ticket className="h-5 w-5" />
                    Search Tickets
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={ticketType}
                      onChange={(e) => setTicketType(e.target.value)}
                      placeholder="Ticket type (leave empty for all)..."
                      onKeyDown={(e) => e.key === 'Enter' && searchTickets()}
                    />
                    <Button onClick={searchTickets} disabled={loading}>
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    </Button>
                  </div>
                  {renderResults()}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add Ticket
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Ticket ID *"
                    value={newTicket.ticketID}
                    onChange={(e) => setNewTicket({...newTicket, ticketID: e.target.value})}
                  />
                  <Input
                    placeholder="Amount *"
                    type="number"
                    step="0.01"
                    value={newTicket.amount}
                    onChange={(e) => setNewTicket({...newTicket, amount: e.target.value})}
                  />
                  <Input
                    placeholder="License Plate *"
                    value={newTicket.licensePlate}
                    onChange={(e) => setNewTicket({...newTicket, licensePlate: e.target.value})}
                  />
                  <Input
                    placeholder="Ticket Type *"
                    value={newTicket.type}
                    onChange={(e) => setNewTicket({...newTicket, type: e.target.value})}
                  />
                  <Input
                    placeholder="Parkade ID"
                    value={newTicket.parkadeID}
                    onChange={(e) => setNewTicket({...newTicket, parkadeID: e.target.value})}
                  />
                  <Button onClick={addTicket} disabled={loading} className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
                    Add Ticket
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Delete Ticket
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Ticket ID to delete *"
                    value={selectedTicketID}
                    onChange={(e) => setSelectedTicketID(e.target.value)}
                  />
                  <Button onClick={deleteTicket} disabled={loading} variant="destructive" className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Trash2 className="h-4 w-4 mr-2" />}
                    Delete Ticket
                  </Button>
                </CardContent>
              </Card>
            </div>
            {renderMessage()}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Advanced Queries</CardTitle>
                <CardDescription>
                  Run aggregation, nested aggregation, and division queries required by the demo rubric.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-medium text-sm">Aggregation with GROUP BY</h3>
                    <p className="text-xs text-muted-foreground">
                      Total tickets and total revenue per parkade.
                    </p>
                    <Button onClick={runTicketRevenueByParkade} disabled={loading} className="w-full">
                      {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                      Ticket Revenue by Parkade
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-medium text-sm">Aggregation with HAVING</h3>
                    <p className="text-xs text-muted-foreground">
                      Parkades whose average ticket amount is above $60.
                    </p>
                    <Button onClick={runHighAverageTicketAmount} disabled={loading} className="w-full">
                      {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                      High Average Ticket Amount
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-medium text-sm">Nested Aggregation with GROUP BY</h3>
                    <p className="text-xs text-muted-foreground">
                      Parkades whose average ticket amount is above the overall average.
                    </p>
                    <Button onClick={runNestedAggregationQuery} disabled={loading} className="w-full">
                      {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                      Nested Aggregation Query
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-medium text-sm">Division Query</h3>
                    <p className="text-xs text-muted-foreground">
                      Users who have passes for every parkade they track.
                    </p>
                    <Button onClick={runDivisionQuery} disabled={loading} className="w-full">
                      {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                      Division Query
                    </Button>
                  </div>
                </div>

                {renderMessage()}
                {renderResults()}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App
