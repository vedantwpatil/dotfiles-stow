"use strict";var Ce=Object.create;var C=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var xe=Object.getOwnPropertyNames;var fe=Object.getPrototypeOf,Ue=Object.prototype.hasOwnProperty;var _e=(t,o)=>{for(var e in o)C(t,e,{get:o[e],enumerable:!0})},j=(t,o,e,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of xe(o))!Ue.call(t,a)&&a!==e&&C(t,a,{get:()=>o[a],enumerable:!(r=De(o,a))||r.enumerable});return t};var F=(t,o,e)=>(e=t!=null?Ce(fe(t)):{},j(o||!t||!t.__esModule?C(e,"default",{value:t,enumerable:!0}):e,t)),ve=t=>j(C({},"__esModule",{value:!0}),t);var ra={};_e(ra,{default:()=>aa});module.exports=ve(ra);var u=require("@raycast/api");var s=require("@raycast/api"),k=F(require("react")),b=require("react/jsx-runtime");function v(t,o=100){return t.length>o?t.slice(0,o)+" ...":t}function z(t){let o=t.error,e=()=>{(0,s.launchCommand)({name:s.environment.commandName,type:s.LaunchType.UserInitiated})};return(0,b.jsx)(s.MenuBarExtra,{icon:t.icon,isLoading:t.isLoading,title:t.title,tooltip:t.tooltip,children:o?(0,b.jsx)(S,{title:`Error: ${o}`,icon:{source:s.Icon.Warning},onAction:e}):t.children})}function S(t){return(0,b.jsx)(s.MenuBarExtra.Item,{title:v(t.title),icon:t.icon,subtitle:t.subtitle,shortcut:t.shortcut,onAction:t.onAction,tooltip:t.tooltip})}function Te(t,o){if(!o)return{shown:t,hidden:0};if(k.default.isValidElement(t))return{shown:[t],hidden:0};let e=t;if(!e||e.length<=0)return{shown:void 0,hidden:0};let r=o||10,a=e.slice(0,r),n=e.length-a.length;return{shown:a,hidden:n}}function he(t,o){if(!(!t||t.length<=0))return t.join(o)}function M(t){let o=he([t.title,t.subtitle].filter(n=>n)," "),{shown:e,hidden:r}=Te(t.children,t.maxChildren),a=e===void 0||e.length<=0;return(0,b.jsxs)(s.MenuBarExtra.Section,{title:o,children:[e,r>0&&t.moreElement&&t.moreElement(r),a&&t.emptyElement&&t.emptyElement]})}function G(){return(0,b.jsx)(s.MenuBarExtra.Item,{title:"Configure Command",shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},icon:s.Icon.Gear,onAction:()=>(0,s.openCommandPreferences)()})}function H(t){let o=t.min||1,e=t.max||100,r=t.default||10,n=(0,s.getPreferenceValues)()[t.name]||"",l=Number(n);return isNaN(l)||l<o||l>e?r:l}var ee=require("@raycast/api"),zt=require("lodash");var i=F(require("graphql-tag")),A=i.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,Be=i.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${A}
`,y=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,P=i.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${y}
`,D=i.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${P}
  ${A}
  ${y}
`,we=i.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${P}
  ${A}
  ${y}
`,Q=i.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,$=i.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,W=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Oe=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,K=i.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${P}
  ${Oe}
`,Y=i.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${A}
  ${P}
  ${y}
`,Ve=i.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    reviews(first: 10, states: [PENDING, APPROVED, CHANGES_REQUESTED]) {
      totalCount
      nodes {
        state
        author {
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${A}
  ${P}
  ${y}
`,qe=i.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,X=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,T=i.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,Le=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ne=i.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,je=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Fe=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,ke=i.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Be}
`,ze=i.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,Ge=i.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${y}
`,He=i.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Qe=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${we}
`,$e=i.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${D}
`,We=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${D}
`,Ke=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Ye=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Xe=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Je=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Ze=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,et=i.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${D}
`,tt=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Q}
`,at=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${$}
`,rt=i.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Q}
  ${$}
`,nt=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${W}
`,ot=i.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${W}
`,it=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,ut=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${K}
`,st=i.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Y}
`,pt=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ve}
`,lt=i.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${y}
`,yt=i.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,ct=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${qe}
`,St=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,dt=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,It=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,bt=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Mt=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,gt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,mt=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Rt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,At=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Pt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Et=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Ct=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Dt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,xt=i.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,ft=i.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${Y}
`,Ut=i.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${T}
`,_t=i.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${T}
`,vt=i.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,Tt=i.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,ht=i.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${X}
  ${y}
`,Bt=i.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${X}
`,wt=i.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${D}
`,Ot=i.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${Le}
`,Vt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,qt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Lt=i.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${T}
`,Nt=i.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${y}
  ${K}
`,jt=i.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${y}
`,Ft=i.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,kt=(t,o,e,r)=>t();function J(t,o=kt){return{createLinkedBranch(e,r,a){return o(n=>t.request({document:Ne,variables:e,requestHeaders:{...r,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,r,a){return o(n=>t.request({document:je,variables:e,requestHeaders:{...r,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,r,a){return o(n=>t.request({document:Fe,variables:e,requestHeaders:{...r,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,a){return o(n=>t.request({document:ke,variables:e,requestHeaders:{...r,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,a){return o(n=>t.request({document:ze,variables:e,requestHeaders:{...r,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,a){return o(n=>t.request({document:Ge,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,a){return o(n=>t.request({document:He,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,a){return o(n=>t.request({document:Qe,variables:e,requestHeaders:{...r,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,r,a){return o(n=>t.request({document:$e,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,r,a){return o(n=>t.request({document:We,variables:e,requestHeaders:{...r,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,r,a){return o(n=>t.request({document:Ke,variables:e,requestHeaders:{...r,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,r,a){return o(n=>t.request({document:Ye,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,a){return o(n=>t.request({document:Xe,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,a){return o(n=>t.request({document:Je,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,a){return o(n=>t.request({document:Ze,variables:e,requestHeaders:{...r,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,r,a){return o(n=>t.request({document:et,variables:e,requestHeaders:{...r,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,r,a){return o(n=>t.request({document:tt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,a){return o(n=>t.request({document:at,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,a){return o(n=>t.request({document:rt,variables:e,requestHeaders:{...r,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,a){return o(n=>t.request({document:nt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,a){return o(n=>t.request({document:ot,variables:e,requestHeaders:{...r,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,a){return o(n=>t.request({document:it,variables:e,requestHeaders:{...r,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,r,a){return o(n=>t.request({document:ut,variables:e,requestHeaders:{...r,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,r,a){return o(n=>t.request({document:st,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,r,a){return o(n=>t.request({document:pt,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,a){return o(n=>t.request({document:lt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,a){return o(n=>t.request({document:yt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,a){return o(n=>t.request({document:ct,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,r,a){return o(n=>t.request({document:St,variables:e,requestHeaders:{...r,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,a){return o(n=>t.request({document:dt,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,a){return o(n=>t.request({document:It,variables:e,requestHeaders:{...r,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,a){return o(n=>t.request({document:bt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,a){return o(n=>t.request({document:Mt,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,a){return o(n=>t.request({document:gt,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,a){return o(n=>t.request({document:mt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,r,a){return o(n=>t.request({document:Rt,variables:e,requestHeaders:{...r,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,r,a){return o(n=>t.request({document:At,variables:e,requestHeaders:{...r,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,a){return o(n=>t.request({document:Pt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,a){return o(n=>t.request({document:Et,variables:e,requestHeaders:{...r,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,a){return o(n=>t.request({document:Ct,variables:e,requestHeaders:{...r,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,a){return o(n=>t.request({document:Dt,variables:e,requestHeaders:{...r,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,a){return o(n=>t.request({document:xt,variables:e,requestHeaders:{...r,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,r,a){return o(n=>t.request({document:ft,variables:e,requestHeaders:{...r,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,r,a){return o(n=>t.request({document:Ut,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,r,a){return o(n=>t.request({document:_t,variables:e,requestHeaders:{...r,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,a){return o(n=>t.request({document:vt,variables:e,requestHeaders:{...r,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,a){return o(n=>t.request({document:Tt,variables:e,requestHeaders:{...r,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,r,a){return o(n=>t.request({document:ht,variables:e,requestHeaders:{...r,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,a){return o(n=>t.request({document:Bt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,a){return o(n=>t.request({document:wt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,r,a){return o(n=>t.request({document:Ot,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,r,a){return o(n=>t.request({document:Vt,variables:e,requestHeaders:{...r,...n},signal:a}),"addStar","mutation",e)},removeStar(e,r,a){return o(n=>t.request({document:qt,variables:e,requestHeaders:{...r,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,r,a){return o(n=>t.request({document:Lt,variables:e,requestHeaders:{...r,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,r,a){return o(n=>t.request({document:Nt,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,r,a){return o(n=>t.request({document:jt,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,a){return o(n=>t.request({document:Ft,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStatsDetails","query",e)}}}var Z=require("@raycast/api");function h(t,o,{suffix:e="s",withNumber:r=!1}={}){let a=`${o}${t!==1?e:""}`;return r?`${t} ${a}`:a}var c=require("@raycast/api"),x=["container","npm","maven","docker","nuget","rubygems"],B=100,te=5,Gt={container:"Container",npm:"npm",maven:"Maven",docker:"Docker",nuget:"NuGet",rubygems:"RubyGems"},Ht={container:c.Color.Blue,npm:c.Color.Red,maven:c.Color.Orange,docker:c.Color.SecondaryText,nuget:c.Color.Purple,rubygems:c.Color.Magenta};function w(t){return Gt[t]??t}function ae(t){return{source:c.Icon.Box,tintColor:Ht[t]??c.Color.PrimaryText}}function re(t){return typeof t.version_count=="number"?t.version_count:void 0}function ne(t){return[...t].sort((o,e)=>new Date(e.updated_at).getTime()-new Date(o.updated_at).getTime())}function O(t){return x.flatMap(o=>{let e=t.filter(r=>r.package_type===o);return e.length===0?[]:[{packageType:o,title:w(o),packages:e}]})}function oe(t,o){let e=o.trim().toLowerCase();if(e.length===0)return;let r=e.includes("/")?t.filter(a=>a.repository?.full_name?.toLowerCase()===e):t.filter(a=>a.name.toLowerCase()===e);return O(r)[0]?.packages[0]}function ie(t){return new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}).format(t)}var de=require("@raycast/utils");var ue=require("@octokit/rest"),se=require("@raycast/api"),pe=require("@raycast/utils"),le=require("graphql-request");var V=null,q=null,ye=null,Qt=(0,se.getPreferenceValues)();function $t({token:t,type:o}){let e=o==="personal"?`token ${t}`:`bearer ${t}`;ye=t,V=J(new le.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),q=new ue.Octokit({auth:t})}var ce=pe.OAuthService.github({personalAccessToken:Qt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:$t});function Se(){if(!V||!q)throw new Error("GitHub clients not initialized");return{github:V,octokit:q,token:ye}}var Ie=(0,de.withAccessToken)(ce);var be=require("@raycast/utils");var f="read:packages",g=class extends Error{constructor(){super(`Your GitHub token is missing the "${f}" scope.`),this.name="MissingPackagesScopeError"}};function Wt(t){let o=t;return o?.response?.data?.message??o?.message??""}function Kt(t){return t?.status!==403?!1:Wt(t).toLowerCase().includes(f)}async function Yt(t,o){let e=[];for(let r=1;r<=te;r++){let{data:a}=await t.request("GET /user/packages",{package_type:o,per_page:B,page:r});if(e.push(...a),a.length<B)break}return e}function Me(){let{octokit:t}=Se();return(0,be.useCachedPromise)(async()=>{let o=await Promise.allSettled(x.map(a=>Yt(t,a)));if(o.every(a=>a.status==="rejected")){let a=o;throw a.some(n=>Kt(n.reason))?new g:a[0].reason}let e=o.flatMap(a=>a.status==="fulfilled"?a.value:[]),r=x.filter((a,n)=>o[n].status==="rejected");return{packages:ne(e),failedTypes:r}},[],{keepPreviousData:!0})}var me=require("@raycast/utils");var Xt="Total downloads",Jt=/<h3[^>]*title="([\d,]+)"/;async function ge(t){let o=new AbortController,e=setTimeout(()=>o.abort(),1e4);try{let r=await fetch(t,{headers:{accept:"text/html"},signal:o.signal});if(!r.ok)return;let a=await r.text(),n=a.indexOf(Xt);if(n===-1)return;let l=Jt.exec(a.slice(n,n+500));if(!l)return;let m=Number(l[1].replace(/,/g,""));return Number.isFinite(m)?m:void 0}catch{return}finally{clearTimeout(e)}}function Re(t){return(0,me.useCachedPromise)(o=>ge(o),[t?.html_url??""],{execute:t!==void 0})}var p=require("react/jsx-runtime");async function U(){return(0,u.launchCommand)({name:"my-packages",type:u.LaunchType.UserInitiated})}var Zt=30;function ea(){return H({name:"maxitems"})}function ta(){let{showtext:t,titlePackage:o}=(0,u.getPreferenceValues)(),{data:e,isLoading:r,error:a}=Me(),n=e?.packages??[],l=e?.failedTypes??[],m=O(n),I=o?oe(n,o):void 0,{data:R,isLoading:Ae}=Re(I),Pe=I?[v(I.name,Zt),R===void 0?void 0:ie(R)].filter(Boolean).join(" \xB7 "):t?`${n.length}`:void 0,Ee=I?R===void 0?I.name:`${I.name} \u2014 ${R.toLocaleString()} ${h(R,"download")}`:"My Packages",_=a?a instanceof g?`Missing "${f}" scope \u2014 re-authenticate in the extension preferences`:a.message:void 0,L=a instanceof g||n.length===0?_:void 0;return(0,p.jsxs)(z,{title:Pe,icon:{source:u.Icon.Box,tintColor:u.Color.PrimaryText},tooltip:Ee,isLoading:r||Ae,error:L,children:[m.map(E=>(0,p.jsx)(M,{title:E.title,subtitle:`${E.packages.length}`,maxChildren:ea(),moreElement:d=>(0,p.jsx)(S,{title:`... ${d} more`,onAction:()=>U()}),children:E.packages.map(d=>{let N=re(d);return(0,p.jsx)(S,{title:d.name,subtitle:d.repository?.full_name,icon:ae(d.package_type),tooltip:N===void 0?void 0:h(N,"version",{withNumber:!0}),onAction:()=>(0,u.open)(d.html_url)},d.id)})},E.packageType)),!r&&m.length===0?(0,p.jsx)(M,{children:(0,p.jsx)(S,{title:"No Packages",icon:u.Icon.Info})}):null,l.length>0?(0,p.jsx)(M,{children:(0,p.jsx)(S,{title:`Couldn't load ${l.map(w).join(", ")}`,icon:{source:u.Icon.Warning,tintColor:u.Color.Orange},tooltip:"Some packages may be missing from this menu",onAction:()=>U()})}):null,_&&!L?(0,p.jsx)(M,{children:(0,p.jsx)(S,{title:"Couldn't refresh packages",icon:{source:u.Icon.Warning,tintColor:u.Color.Orange},tooltip:_,onAction:()=>U()})}):null,o&&!I&&n.length>0?(0,p.jsx)(M,{children:(0,p.jsx)(S,{title:`No package named "${o}"`,icon:{source:u.Icon.Warning,tintColor:u.Color.Orange},tooltip:"Check the Menu Bar Title preference",onAction:()=>(0,u.openCommandPreferences)()})}):null,(0,p.jsxs)(M,{children:[(0,p.jsx)(S,{title:"Open My Packages",icon:u.Icon.AppWindowList,shortcut:u.Keyboard.Shortcut.Common.Open,onAction:()=>U()}),(0,p.jsx)(G,{})]})]})}var aa=Ie(ta);
