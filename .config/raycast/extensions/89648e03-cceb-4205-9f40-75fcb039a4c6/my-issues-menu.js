"use strict";var we=Object.create;var _=Object.defineProperty;var Le=Object.getOwnPropertyDescriptor;var qe=Object.getOwnPropertyNames;var Ve=Object.getPrototypeOf,Ne=Object.prototype.hasOwnProperty;var Fe=(r,o)=>{for(var e in o)_(r,e,{get:o[e],enumerable:!0})},H=(r,o,e,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of qe(o))!Ne.call(r,a)&&a!==e&&_(r,a,{get:()=>o[a],enumerable:!(t=Le(o,a))||t.enumerable});return r};var Q=(r,o,e)=>(e=r!=null?we(Ve(r)):{},H(o||!r||!r.__esModule?_(e,"default",{value:r,enumerable:!0}):e,r)),je=r=>H(_({},"__esModule",{value:!0}),r);var ya={};Fe(ya,{default:()=>ca});module.exports=je(ya);var s=require("@raycast/api"),Ue=require("@raycast/utils");var u=require("@raycast/api"),$=Q(require("react")),R=require("react/jsx-runtime");function ke(r,o=100){return r.length>o?r.slice(0,o)+" ...":r}function W(r){let o=r.error,e=()=>{(0,u.launchCommand)({name:u.environment.commandName,type:u.LaunchType.UserInitiated})};return(0,R.jsx)(u.MenuBarExtra,{icon:r.icon,isLoading:r.isLoading,title:r.title,tooltip:r.tooltip,children:o?(0,R.jsx)(A,{title:`Error: ${o}`,icon:{source:u.Icon.Warning},onAction:e}):r.children})}function A(r){return(0,R.jsx)(u.MenuBarExtra.Item,{title:ke(r.title),icon:r.icon,subtitle:r.subtitle,shortcut:r.shortcut,onAction:r.onAction,tooltip:r.tooltip})}function ze(r,o){if(!o)return{shown:r,hidden:0};if($.default.isValidElement(r))return{shown:[r],hidden:0};let e=r;if(!e||e.length<=0)return{shown:void 0,hidden:0};let t=o||10,a=e.slice(0,t),n=e.length-a.length;return{shown:a,hidden:n}}function Ge(r,o){if(!(!r||r.length<=0))return r.join(o)}function q(r){let o=Ge([r.title,r.subtitle].filter(n=>n)," "),{shown:e,hidden:t}=ze(r.children,r.maxChildren),a=e===void 0||e.length<=0;return(0,R.jsxs)(u.MenuBarExtra.Section,{title:o,children:[e,t>0&&r.moreElement&&r.moreElement(t),a&&r.emptyElement&&r.emptyElement]})}function K(){return(0,R.jsx)(u.MenuBarExtra.Item,{title:"Configure Command",shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},icon:u.Icon.Gear,onAction:()=>(0,u.openCommandPreferences)()})}function Y(r){let o=r.min||1,e=r.max||100,t=r.default||10,n=(0,u.getPreferenceValues)()[r.name]||"",m=Number(n);return isNaN(m)||m<o||m>e?t:m}var l=require("@raycast/api"),I=require("react/jsx-runtime");var J=({sortQuery:r,setSortQuery:o,data:e})=>o?(0,I.jsxs)(l.MenuBarExtra.Submenu,{title:"Sort By",icon:l.Icon.ArrowUp,children:[e.filter(({value:t})=>!t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,I.jsx)(X,{title:t,value:a,sortQuery:r??"",setSortQuery:o},a||"relevance")),e.some(({value:t})=>t.startsWith("sort:reaction"))&&(0,I.jsx)(l.MenuBarExtra.Section,{title:"Most Reactions",children:e.filter(({value:t})=>t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,I.jsx)(X,{title:t,value:a,sortQuery:r??"",setSortQuery:o},a))})]}):(0,I.jsx)(I.Fragment,{}),X=({title:r,value:o,sortQuery:e,setSortQuery:t})=>(0,I.jsx)(l.MenuBarExtra.Item,{title:r,icon:e===o?{source:l.Icon.CheckCircle,tintColor:l.Color.Green}:l.Icon.Circle,onAction:()=>t(o)});var g=require("@raycast/api");var i=Q(require("graphql-tag")),E=i.default`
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
`,He=i.default`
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
  ${E}
`,b=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,C=i.default`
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
  ${b}
`,v=i.default`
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
  ${C}
  ${E}
  ${b}
`,Qe=i.default`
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
  ${C}
  ${E}
  ${b}
`,Z=i.default`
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
`,ee=i.default`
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
`,te=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,$e=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,ae=i.default`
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
  ${C}
  ${$e}
`,re=i.default`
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
  ${E}
  ${C}
  ${b}
`,We=i.default`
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
  ${E}
  ${C}
  ${b}
`,Ke=i.default`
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
`,ne=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,V=i.default`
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
`,Ye=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Xe=i.default`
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
`,Je=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ze=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,et=i.default`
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
  ${He}
`,tt=i.default`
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
`,at=i.default`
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
  ${b}
`,rt=i.default`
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
`,nt=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Qe}
`,ot=i.default`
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
  ${v}
`,it=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${v}
`,ut=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,st=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,pt=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,lt=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ct=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,yt=i.default`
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
  ${v}
`,St=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Z}
`,dt=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${ee}
`,It=i.default`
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
  ${Z}
  ${ee}
`,bt=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${te}
`,Mt=i.default`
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
  ${te}
`,gt=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,mt=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${ae}
`,Rt=i.default`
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
  ${re}
`,At=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${We}
`,Pt=i.default`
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
  ${b}
`,Et=i.default`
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
`,Ct=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Ke}
`,Dt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,xt=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ft=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ut=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,_t=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,vt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Tt=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,ht=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Bt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Ot=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,wt=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Lt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,qt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Vt=i.default`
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
`,Nt=i.default`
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
  ${re}
`,Ft=i.default`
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
  ${V}
`,jt=i.default`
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
  ${V}
`,kt=i.default`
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
`,zt=i.default`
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
`,Gt=i.default`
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
  ${ne}
  ${b}
`,Ht=i.default`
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
  ${ne}
`,Qt=i.default`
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
  ${v}
`,$t=i.default`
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
  ${Ye}
`,Wt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Kt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Yt=i.default`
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
  ${V}
`,Xt=i.default`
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
  ${b}
  ${ae}
`,Jt=i.default`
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
  ${b}
`,Zt=i.default`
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
`,ea=(r,o,e,t)=>r();function oe(r,o=ea){return{createLinkedBranch(e,t,a){return o(n=>r.request({document:Xe,variables:e,requestHeaders:{...t,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return o(n=>r.request({document:Je,variables:e,requestHeaders:{...t,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return o(n=>r.request({document:Ze,variables:e,requestHeaders:{...t,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return o(n=>r.request({document:et,variables:e,requestHeaders:{...t,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return o(n=>r.request({document:tt,variables:e,requestHeaders:{...t,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return o(n=>r.request({document:at,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return o(n=>r.request({document:rt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return o(n=>r.request({document:nt,variables:e,requestHeaders:{...t,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return o(n=>r.request({document:ot,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return o(n=>r.request({document:it,variables:e,requestHeaders:{...t,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return o(n=>r.request({document:ut,variables:e,requestHeaders:{...t,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return o(n=>r.request({document:st,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return o(n=>r.request({document:pt,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return o(n=>r.request({document:lt,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return o(n=>r.request({document:ct,variables:e,requestHeaders:{...t,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return o(n=>r.request({document:yt,variables:e,requestHeaders:{...t,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return o(n=>r.request({document:St,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return o(n=>r.request({document:dt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return o(n=>r.request({document:It,variables:e,requestHeaders:{...t,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return o(n=>r.request({document:bt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return o(n=>r.request({document:Mt,variables:e,requestHeaders:{...t,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return o(n=>r.request({document:gt,variables:e,requestHeaders:{...t,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return o(n=>r.request({document:mt,variables:e,requestHeaders:{...t,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return o(n=>r.request({document:Rt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return o(n=>r.request({document:At,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return o(n=>r.request({document:Pt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return o(n=>r.request({document:Et,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return o(n=>r.request({document:Ct,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return o(n=>r.request({document:Dt,variables:e,requestHeaders:{...t,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return o(n=>r.request({document:xt,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return o(n=>r.request({document:ft,variables:e,requestHeaders:{...t,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return o(n=>r.request({document:Ut,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return o(n=>r.request({document:_t,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return o(n=>r.request({document:vt,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return o(n=>r.request({document:Tt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return o(n=>r.request({document:ht,variables:e,requestHeaders:{...t,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return o(n=>r.request({document:Bt,variables:e,requestHeaders:{...t,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return o(n=>r.request({document:Ot,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return o(n=>r.request({document:wt,variables:e,requestHeaders:{...t,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:Lt,variables:e,requestHeaders:{...t,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:qt,variables:e,requestHeaders:{...t,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return o(n=>r.request({document:Vt,variables:e,requestHeaders:{...t,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return o(n=>r.request({document:Nt,variables:e,requestHeaders:{...t,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return o(n=>r.request({document:Ft,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return o(n=>r.request({document:jt,variables:e,requestHeaders:{...t,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return o(n=>r.request({document:kt,variables:e,requestHeaders:{...t,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return o(n=>r.request({document:zt,variables:e,requestHeaders:{...t,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return o(n=>r.request({document:Gt,variables:e,requestHeaders:{...t,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return o(n=>r.request({document:Ht,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return o(n=>r.request({document:Qt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return o(n=>r.request({document:$t,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return o(n=>r.request({document:Wt,variables:e,requestHeaders:{...t,...n},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return o(n=>r.request({document:Kt,variables:e,requestHeaders:{...t,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return o(n=>r.request({document:Yt,variables:e,requestHeaders:{...t,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return o(n=>r.request({document:Xt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return o(n=>r.request({document:Jt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return o(n=>r.request({document:Zt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStatsDetails","query",e)}}}var ie=require("@raycast/api");function ue(r){return r.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:g.Color.SecondaryText},text:"Closed as not planned",color:g.Color.Purple}:r.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:g.Color.Purple},text:"Closed as completed",color:g.Color.Purple}:r.closed?{icon:{source:"issue-closed.svg",tintColor:g.Color.Purple},text:"Closed",color:g.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:g.Color.Green},text:"Open",color:g.Color.Green}}var se=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],pe="sort:updated-desc";var Me=require("@raycast/utils");var le=require("@octokit/rest"),ce=require("@raycast/api"),ye=require("@raycast/utils"),Se=require("graphql-request");var N=null,F=null,de=null,aa=(0,ce.getPreferenceValues)();function ra({token:r,type:o}){let e=o==="personal"?`token ${r}`:`bearer ${r}`;de=r,N=oe(new Se.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),F=new le.Octokit({auth:r})}var Ie=ye.OAuthService.github({personalAccessToken:aa.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:ra});function be(){if(!N||!F)throw new Error("GitHub clients not initialized");return{github:N,octokit:F,token:de}}var ge=(0,Me.withAccessToken)(Ie);var Ce=require("@raycast/utils"),T=require("date-fns"),De=require("lodash");var me=require("@raycast/api"),na=require("lodash");function Re(r,o,{suffix:e="s",withNumber:t=!1}={}){let a=`${o}${r!==1?e:""}`;return t?`${r} ${a}`:a}var j=require("node:child_process");var Pe=require("node:util"),c=require("@raycast/api"),oa=require("@raycast/utils");var or=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:c.Color.PrimaryText},shortcut:c.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:c.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:c.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:c.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:c.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:c.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:c.Color.PrimaryText}}];var ia=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],ua=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],sa=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],ir=ia[0].value,ur=ua[0].value,sr=sa[0].value;var pr=(0,Pe.promisify)(j.execFile);var D="\x1B",Ae="\x07",lr=new RegExp(`${D}][^${Ae}${D}]*(?:${Ae}|${D}\\\\)`,"g"),cr=new RegExp(`${D}\\[[0-9;?]*[A-Za-z]`,"g"),yr=new RegExp(`${D}\\([0-9A-Za-z]`,"g");function Ee(r,o,e){if(e)return`repo:${e}`;let t=o.filter(Boolean);return r==="all"?"":r==="exclude"?t.map(a=>`-repo:${a}`).join(" "):t.map(a=>`repo:${a}`).join(" ")}function xe({sortQuery:r,repository:o,showCreated:e,showAssigned:t,showMentioned:a,showRecentlyClosed:n,filterMode:m,repositoryList:h}){let{github:B}=be(),{data:M,...x}=(0,Ce.useCachedPromise)(async(p,O,ve,z,G,w,Te,he)=>{let Be=`updated:>${(0,T.format)((0,T.subDays)(Date.now(),60),"yyyy-MM-dd")}`,Oe=Ee(Te,he,p);return(await Promise.all([...ve?["is:issue author:@me archived:false is:open"]:[],...w?["is:issue author:@me archived:false is:closed"]:[],...z?["is:issue assignee:@me archived:false is:open"]:[],...z&&w?["is:issue assignee:@me archived:false is:closed"]:[],...G?["is:issue mentions:@me archived:false is:open"]:[],...G&&w?["is:issue mentions:@me archived:false is:closed"]:[]].map(L=>B.searchIssues({query:`${L} ${O} ${Be} ${Oe}`,numberOfItems:20})))).map(L=>L.search.nodes)},[o,r,e,t,a,n,m,h]),f,P,d,y,U,k;if(M){let p=0;e&&(f=M[p++]),n&&(P=M[p++]),t&&(d=M[p++],n&&(y=M[p++])),a&&(U=M[p++],n&&(k=M[p++]))}let _e=(0,De.uniqBy)([...P||[],...y||[],...k||[]],"id");return{data:[{title:"Created",issues:f},{title:"Assigned",issues:d},{title:"Mentioned",issues:U},{title:"Recently Closed",issues:_e}].filter(p=>p.issues&&p.issues.length>0).map(p=>{let O=Re(p.issues?.length??0,"issue",{withNumber:!0});return{...p,subtitle:O}}),...x}}var S=require("react/jsx-runtime");async function fe(){return(0,s.launchCommand)({name:"my-issues",type:s.LaunchType.UserInitiated})}function pa(){return Y({name:"maxitems"})}function la(){let[r,o]=(0,Ue.useCachedState)("sort-query",pe,{cacheNamespace:"github-my-issue-menu"}),{showtext:e,showCreated:t,showAssigned:a,showMentioned:n,showRecentlyClosed:m,useUnreadIndicator:h,repositoryFilterMode:B,repositoryList:M}=(0,s.getPreferenceValues)(),{data:x,isLoading:f}=xe({repository:null,sortQuery:r,showCreated:t,showAssigned:a,showMentioned:n,showRecentlyClosed:m,filterMode:B,repositoryList:M?.split(",").map(d=>d.trim())||[]}),P=x?.reduce((d,y)=>d+(y.issues??[]).length,0);return(0,S.jsxs)(W,{title:e?`${P}`:void 0,icon:{source:`issue-open${h&&P>0?"-unread":""}.svg`,tintColor:s.Color.PrimaryText},isLoading:f,children:[x?.map(d=>(0,S.jsx)(q,{title:d.title,maxChildren:pa(),moreElement:y=>(0,S.jsx)(A,{title:`... ${y} more`,onAction:()=>fe()}),emptyElement:(0,S.jsx)(A,{title:"No Issues"}),children:d.issues?.map(y=>{let U=ue(y);return(0,S.jsx)(A,{title:`#${y.number} ${y.title}`,icon:{source:U.icon.source,tintColor:s.Color.PrimaryText},onAction:()=>(0,s.open)(y.url)},y.id)})},d.title)),(0,S.jsxs)(q,{children:[(0,S.jsx)(A,{title:"Open My Issues",icon:s.Icon.AppWindowList,shortcut:s.Keyboard.Shortcut.Common.Open,onAction:()=>fe()}),(0,S.jsx)(J,{sortQuery:r,setSortQuery:o,data:se}),(0,S.jsx)(K,{})]})]})}var ca=ge(la);
