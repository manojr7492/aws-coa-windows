# GetStudioTermResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Term IRI. | 
**kind** | [**StudioTermKind**](StudioTermKind.md) |  | 
**label** | **str** | Main label. | 
**labels** | [**List[StudioLabel]**](StudioLabel.md) | Every &#x60;rdfs:label&#x60;. | 
**alt_labels** | **List[str]** | &#x60;skos:altLabel&#x60; values. | 
**comment** | **str** | &#x60;rdfs:comment&#x60;. | 
**editable** | **bool** | True when the term is in the namespace&#39;s IRI space. | 
**parents** | [**List[StudioTermRef]**](StudioTermRef.md) | Named parents (classes). | [optional] 
**children** | [**List[StudioTermRef]**](StudioTermRef.md) | Named children (classes). | [optional] 
**matches** | [**List[StudioMatch]**](StudioMatch.md) | Groundings (classes). | [optional] 
**properties** | [**List[StudioTermProperty]**](StudioTermProperty.md) | Properties using the class (classes). | [optional] 
**domain** | [**List[StudioTermRef]**](StudioTermRef.md) | Domain classes (properties). | [optional] 
**range** | [**List[StudioTermRef]**](StudioTermRef.md) | Range classes or datatype (properties). | [optional] 
**mappings** | [**List[StudioMapping]**](StudioMapping.md) | R2RML maps. | 
**structured_answered** | **bool** | True when structured queries answer the class (classes): it is mapped, a mapped class reaches it by a forward &#x60;rdfs:subClassOf&#x60;/&#x60;owl:equivalentClass&#x60; path, or it states &#x60;owl:equivalentClass&#x60; to a mapped class. | [optional] 

## Example

```python
from coa_control_plane_server.models.get_studio_term_response_content import GetStudioTermResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetStudioTermResponseContent from a JSON string
get_studio_term_response_content_instance = GetStudioTermResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetStudioTermResponseContent.to_json())

# convert the object into a dict
get_studio_term_response_content_dict = get_studio_term_response_content_instance.to_dict()
# create an instance of GetStudioTermResponseContent from a dict
get_studio_term_response_content_from_dict = GetStudioTermResponseContent.from_dict(get_studio_term_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


