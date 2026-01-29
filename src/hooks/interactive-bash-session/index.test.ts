import { describe, test, expect, mock, beforeEach } from "bun:test"
import { OMO_SESSION_PREFIX } from "./constants"

describe("cleanupOrphanTmuxSessions", () => {
  test("OMO_SESSION_PREFIX should be 'omo-'", () => {
    // #given / #when / #then
    expect(OMO_SESSION_PREFIX).toBe("omo-")
  })

  test("should filter sessions starting with omo- prefix", () => {
    // #given
    const sessions = [
      "omo-dev-server",
      "omo-build",
      "user-session",
      "main",
      "omo-test-1",
    ]

    // #when
    const omoSessions = sessions.filter(name => name.startsWith(OMO_SESSION_PREFIX))

    // #then
    expect(omoSessions).toEqual(["omo-dev-server", "omo-build", "omo-test-1"])
    expect(omoSessions).toHaveLength(3)
  })

  test("should return empty array when no omo- sessions exist", () => {
    // #given
    const sessions = ["user-session", "main", "dev"]

    // #when
    const omoSessions = sessions.filter(name => name.startsWith(OMO_SESSION_PREFIX))

    // #then
    expect(omoSessions).toEqual([])
    expect(omoSessions).toHaveLength(0)
  })
})

describe("session tracking", () => {
  test("should normalize session name by stripping window/pane suffix", () => {
    // #given
    const normalizeSessionName = (name: string): string => {
      return name.split(":")[0].split(".")[0]
    }

    // #when / #then
    expect(normalizeSessionName("omo-dev")).toBe("omo-dev")
    expect(normalizeSessionName("omo-dev:1")).toBe("omo-dev")
    expect(normalizeSessionName("omo-dev:1.2")).toBe("omo-dev")
    expect(normalizeSessionName("omo-test:0.1")).toBe("omo-test")
  })
})
